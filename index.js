require("dotenv").config();

// ✅ Keep-alive web server (for Replit / UptimeRobot)
const http = require("http");
const PORT = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Grimwood Clock Bot is running ✅");
  })
  .listen(PORT, () => console.log("Health server running on port", PORT));

const fs = require("fs");
const path = require("path");
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  ChannelType,
} = require("discord.js");

// ✅ Need GuildMessages to fetch/delete messages in clock channel
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

// ========= CONFIG =========
const TZ = process.env.TZ || "America/New_York";
const CLOCK_CHANNEL_ID = process.env.CLOCK_CHANNEL_ID;
const ARCHIVE_CHANNEL_ID = process.env.ARCHIVE_CHANNEL_ID;

const ADMIN_USER_IDS = (process.env.ADMIN_USER_IDS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const DATA_FILE = path.join(__dirname, "clock_data.json");

// ✅ NEW: remembers which dates we already archived so we don’t duplicate
const STATE_FILE = path.join(__dirname, "clock_archive_state.json");

// ========= HELPERS =========
function nowISO() {
  return new Date().toISOString();
}

function formatNY(date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function nyDateKey(dateObj) {
  // returns YYYY-MM-DD for TZ
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(dateObj);
  return parts; // "YYYY-MM-DD"
}

function loadData() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) || [];
  } catch {
    return [];
  }
}

function saveData(arr) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2), "utf8");
}

function addEntry(entry) {
  const data = loadData();
  data.push(entry);
  saveData(data);
}

function isAdmin(userId) {
  return ADMIN_USER_IDS.includes(userId);
}

function loadState() {
  try {
    if (!fs.existsSync(STATE_FILE)) return { archivedDates: [] };
    const state = JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) || {};
    if (!Array.isArray(state.archivedDates)) state.archivedDates = [];
    return state;
  } catch {
    return { archivedDates: [] };
  }
}

function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf8");
}

function groupEntriesByDate(entries) {
  const map = new Map(); // dateKey -> entries[]
  for (const e of entries) {
    const d = new Date(e.timestampISO);
    const key = nyDateKey(d);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(e);
  }

  // sort each date’s entries by time
  for (const [k, arr] of map) {
    arr.sort((a, b) => new Date(a.timestampISO) - new Date(b.timestampISO));
  }

  return map;
}

async function deleteBotMessagesForDate(clockChannel, dateKey) {
  let deleted = 0;
  let beforeId = undefined;

  // scan up to ~1500 messages (15 batches of 100)
  for (let rounds = 0; rounds < 15; rounds++) {
    const fetched = await clockChannel.messages.fetch({
      limit: 100,
      before: beforeId,
    });

    if (fetched.size === 0) break;

    const arr = [...fetched.values()];
    beforeId = arr[arr.length - 1].id;

    for (const msg of arr) {
      if (!msg.author) continue;

      // only delete messages created by THIS bot
      if (msg.author.id !== client.user.id) continue;

      const msgKey = nyDateKey(msg.createdAt);
      if (msgKey !== dateKey) continue;

      try {
        await msg.delete();
        deleted++;
      } catch {
        // ignore individual failures
      }
    }
  }

  return deleted;
}

// ========= SLASH COMMANDS =========
const commands = [
  new SlashCommandBuilder()
    .setName("clockout")
    .setDescription("Clock out for a break")
    .addStringOption((opt) =>
      opt.setName("reason").setDescription("Optional reason").setRequired(false)
    ),

  new SlashCommandBuilder()
    .setName("clockin")
    .setDescription("Clock back in from a break")
    .addStringOption((opt) =>
      opt.setName("note").setDescription("Optional note").setRequired(false)
    ),

  new SlashCommandBuilder()
    .setName("archive")
    .setDescription("Archive ALL unarchived days (Admin only)"),

  new SlashCommandBuilder()
    .setName("archiveone")
    .setDescription("Archive a specific day (Admin only)")
    .addStringOption((opt) =>
      opt
        .setName("date")
        .setDescription("YYYY-MM-DD in America/New_York (example: 2026-01-03)")
        .setRequired(true)
    ),
].map((c) => c.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

async function registerCommands() {
  await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), {
    body: commands,
  });
}

// ========= ARCHIVE CORE =========
async function archiveDates({ guild, dateKeys }) {
  const archiveChannel = await guild.channels.fetch(ARCHIVE_CHANNEL_ID);
  const clockChannel = await guild.channels.fetch(CLOCK_CHANNEL_ID);

  if (!archiveChannel || !clockChannel) {
    throw new Error("Archive channel or Clock channel not found. Check IDs in .env.");
  }
  if (archiveChannel.type !== ChannelType.GuildText) {
    throw new Error("Archive channel must be a text channel.");
  }
  if (clockChannel.type !== ChannelType.GuildText) {
    throw new Error("Clock channel must be a text channel.");
  }

  const allData = loadData();
  const state = loadState();

  const grouped = groupEntriesByDate(allData);

  let totalArchivedEntries = 0;
  let totalDeletedMessages = 0;
  const skipped = [];
  const done = [];

  for (const dateKey of dateKeys) {
    // skip if date already archived
    if (state.archivedDates.includes(dateKey)) {
      skipped.push(dateKey);
      continue;
    }

    const entries = grouped.get(dateKey) || [];
    if (entries.length === 0) {
      skipped.push(dateKey);
      continue;
    }

    // Build a nice header
    const headerDate = new Date(entries[0].timestampISO);
    const headerText = `Clock Archive — ${formatNY(headerDate)} (${TZ})`;

    await archiveChannel.send(headerText);

    for (const e of entries) {
      await archiveChannel.send(
        `${e.type === "OUT" ? "⏸️" : "▶️"} <@${e.userId}> at ${e.stamped}\n${e.text || "(none)"}`
      );
    }

    // delete bot messages for that day from the clock channel
    const deleted = await deleteBotMessagesForDate(clockChannel, dateKey);

    // remove those entries from JSON so it can’t re-archive later
    const remaining = loadData().filter((e) => nyDateKey(new Date(e.timestampISO)) !== dateKey);
    saveData(remaining);

    // mark date as archived
    state.archivedDates.push(dateKey);
    saveState(state);

    totalArchivedEntries += entries.length;
    totalDeletedMessages += deleted;
    done.push({ dateKey, entries: entries.length, deleted });
  }

  return { done, skipped, totalArchivedEntries, totalDeletedMessages };
}

// ========= EVENTS =========
client.once("clientReady", async () => {
  console.log(`Logged in as ${client.user.tag}`);
  await registerCommands();
});

client.on("interactionCreate", async (interaction) => {
  try {
    if (!interaction.isChatInputCommand()) return;

    const userId = interaction.user.id;
    const mention = `<@${userId}>`;
    const now = new Date();
    const stamped = formatNY(now);

    // Optional: enforce clock channel for clockin/clockout
    if (
      (interaction.commandName === "clockout" ||
        interaction.commandName === "clockin") &&
      CLOCK_CHANNEL_ID &&
      interaction.channelId !== CLOCK_CHANNEL_ID
    ) {
      return interaction.reply({
        content: "Please use this command in the clock channel.",
        ephemeral: true,
      });
    }

    if (interaction.commandName === "clockout") {
      const reason = interaction.options.getString("reason") || "(none)";
      addEntry({
        type: "OUT",
        userId,
        timestampISO: nowISO(),
        stamped,
        text: reason,
      });

      return interaction.reply(
        `⏸️ ${mention} clocked out at **${stamped} (${TZ})**\nReason: ${reason}`
      );
    }

    if (interaction.commandName === "clockin") {
      const note = interaction.options.getString("note") || "(none)";
      addEntry({
        type: "IN",
        userId,
        timestampISO: nowISO(),
        stamped,
        text: note,
      });

      return interaction.reply(
        `▶️ ${mention} clocked in at **${stamped} (${TZ})**\nNote: ${note}`
      );
    }

    // Admin-only archiving
    if (interaction.commandName === "archive" || interaction.commandName === "archiveone") {
      if (!isAdmin(userId)) {
        return interaction.reply({ content: "You don’t have permission.", ephemeral: true });
      }

      await interaction.deferReply({ ephemeral: true });

      const allData = loadData();
      if (!allData.length) return interaction.editReply("No stored entries found.");

      const grouped = groupEntriesByDate(allData);
      const allDates = [...grouped.keys()].sort(); // YYYY-MM-DD sorts correctly

      let datesToArchive = allDates;

      if (interaction.commandName === "archiveone") {
        const dateKey = interaction.options.getString("date").trim();
        // basic validation
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
          return interaction.editReply("Date format must be YYYY-MM-DD (example: 2026-01-03).");
        }
        datesToArchive = [dateKey];
      }

      // Safety cap so you don’t spam 400 days at once by accident
      if (interaction.commandName === "archive" && datesToArchive.length > 31) {
        return interaction.editReply(
          `Too many unarchived days (${datesToArchive.length}). Use /archiveone or archive in chunks.`
        );
      }

      const result = await archiveDates({
        guild: interaction.guild,
        dateKeys: datesToArchive,
      });

      const lines = [];

      if (result.done.length) {
        lines.push("✅ Archived:");
        for (const d of result.done) {
          lines.push(`• ${d.dateKey} — ${d.entries} entries, deleted ${d.deleted} bot messages`);
        }
      }

      if (result.skipped.length) {
        lines.push("");
        lines.push("⏭️ Skipped (already archived or no data):");
        lines.push(result.skipped.map((x) => `• ${x}`).join("\n"));
      }

      lines.push("");
      lines.push(
        `Totals: archived ${result.totalArchivedEntries} entries, deleted ${result.totalDeletedMessages} bot messages.`
      );

      return interaction.editReply(lines.join("\n"));
    }
  } catch (err) {
    console.error(err);
    if (interaction.isRepliable()) {
      try {
        await interaction.reply({ content: "Something went wrong. Check console logs.", ephemeral: true });
      } catch {}
    }
  }
});

client.login(process.env.DISCORD_TOKEN);