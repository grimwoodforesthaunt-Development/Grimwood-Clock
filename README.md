# 🕒 Grimwood Clock

Grimwood Clock is a Discord staff-status and clock-in/clock-out system originally created for Grimwood Forest Creative & Operations.

The bot allows staff members to record and display their current work status in an organized Discord channel. Depending on the included version of the code, statuses may include clocked in, clocked out, available, on break, at lunch, or off duty.

This repository contains the source code required to create and operate your own version of Grimwood Clock.

> **Important:** This repository provides the source code only. It does not include an active Discord bot account, private Discord server, hosting service, or private environment variables. You must create and configure your own Discord application before the bot can operate.

--- this was mode by
Developed and maintained by officialdarkevilpark.

## 📋 Table of Contents

- [What Grimwood Clock Does](#-what-grimwood-clock-does)
- [Important Security Information](#-important-security-information)
- [What You Need](#-what-you-need)
- [Create a Discord Application](#-create-a-discord-application)
- [Create the Bot Account](#-create-the-bot-account)
- [Configure Bot Access and Intents](#-configure-bot-access-and-intents)
- [Invite the Bot to Your Server](#-invite-the-bot-to-your-server)
- [Find Discord IDs](#-find-discord-ids)
- [Project Files Explained](#-project-files-explained)
- [Environment Variables](#-environment-variables)
- [Create the Environment File](#-create-the-environment-file)
- [Install and Run the Bot](#-install-and-run-the-bot)
- [Using Replit](#-using-replit)
- [Using Another Code Editor](#-using-another-code-editor)
- [Data and Archive Files](#-data-and-archive-files)
- [Updating the Bot](#-updating-the-bot)
- [Troubleshooting](#-troubleshooting)
- [Privacy and Data Responsibility](#-privacy-and-data-responsibility)
- [Credits](#-credits)
- [Disclaimer](#-disclaimer)

---

## 🌲 What Grimwood Clock Does

Grimwood Clock is designed to help a Discord community or organization manage staff work statuses.

Its primary purposes include:

- Allowing staff members to clock in
- Allowing staff members to clock out
- Recording staff status changes
- Supporting break and lunch statuses
- Supporting off-duty or unavailable statuses
- Displaying staff availability clearly
- Saving clock information in local JSON files
- Archiving completed clock records
- Restricting administrative functions to approved users
- Displaying dates and times in a selected timezone
- Operating inside a selected Discord server
- Keeping clock activity organized in designated Discord channels

The exact commands and behavior depend on the version of `index.js` included in this repository.

---

## 🔐 Important Security Information

Never publicly share any of the following:

- Your Discord bot token
- Your personal `.env` file
- Private API keys
- Private staff records
- Private server information that you do not want publicly available

Your Discord token acts like the bot account's password.

Anyone who obtains the token may be able to log in as the bot and control it. Do not paste a real token into GitHub, Discord messages, screenshots, public documents, or support posts.

This repository should contain a safe example configuration, but it should not contain a real working bot token.

If a token is accidentally exposed:

1. Open the Discord Developer Portal.
2. Select the affected application.
3. Open the **Bot** section.
4. Reset or regenerate the token.
5. Replace the old token in your hosting environment.
6. Restart the bot.

---

## ✅ What You Need

Before setting up Grimwood Clock, you need:

- A Discord account
- A Discord server where you have permission to add bots
- A Discord application and bot account
- The downloaded files from this repository
- Node.js
- An internet connection
- A place to run the bot

You may use:

- Replit
- Visual Studio Code
- Another Node.js-compatible code editor or hosting service
- Your own computer or server

The original developer recommends Replit for beginners because the files, console, dependencies, and environment variables can be managed from one website.

### Useful Links

- Discord Developer Portal:  
  https://discord.com/developers/home

- Discord Applications Page:  
  https://discord.com/developers/applications

- Replit:  
  https://replit.com/

- Replit GitHub Import:  
  https://replit.com/import

- Node.js:  
  https://nodejs.org/

- GitHub:  
  https://github.com/

---

## 🤖 Create a Discord Application

The first step is creating your own Discord application.

1. Visit the Discord Developer Portal:

   https://discord.com/developers/home

2. Sign in using the Discord account that manages your server.

3. Open the **Applications** section.

4. Select **New Application** or the current option used to create an application.

5. Enter a name for the application.

You may name it:

```text
Grimwood Clock
```

You may also use another name when creating your own customized version.

6. Accept Discord's required developer terms or confirmation checkbox.

7. Select **Create**.

Your Discord application has now been created.

The application itself is the main container for the bot. It includes the bot account, Application ID, installation settings, permissions, commands, and token.

---

## 🧩 Create the Bot Account

After creating the Discord application:

1. Select the application in the Developer Portal.
2. Open the **Bot** section in the left menu.
3. Select **Add Bot**, **Build a Bot**, or the current equivalent option if Discord displays one.
4. Confirm the action.
5. Give the bot the name you want displayed in Discord.
6. Upload a profile image if desired.

You may use the included image file:

```text
generated-icon.png
```

The bot account and the application are connected, but they serve different purposes:

- The **application** contains the settings and IDs.
- The **bot account** is the account that appears inside your Discord server.
- The **bot token** allows the source code to log in as that bot account.

---

## 🔑 Obtain the Discord Bot Token

Inside the application:

1. Open the **Bot** section.
2. Locate the token area.
3. Select **Reset Token**, **View Token**, or **Copy Token**, depending on what Discord displays.
4. Complete any required password or two-factor authentication confirmation.
5. Copy the token.
6. Place it only inside your private environment configuration.

Do not place the token directly inside `index.js`.

Do not place the token inside this README.

Do not upload the token to GitHub.

Your environment variable should eventually look similar to this:

```env
DISCORD_TOKEN=YOUR_PRIVATE_BOT_TOKEN
```

The value after the equals sign must be your actual token when running your private copy.

---

## 🆔 Find the Application ID / Client ID

The Client ID is also commonly shown as the **Application ID**.

To find it:

1. Open your application in the Discord Developer Portal.
2. Open **General Information**.
3. Locate **Application ID**.
4. Copy the number.

Place it in your environment configuration:

```env
CLIENT_ID=YOUR_APPLICATION_ID
```

Example format:

```env
CLIENT_ID=123456789012345678
```

Do not type `CLIENT_ID=` twice.

Incorrect:

```env
CLIENT_ID=CLIENT_ID=123456789012345678
```

Correct:

```env
CLIENT_ID=123456789012345678
```

---

## ⚙️ Configure Bot Access and Intents

Open the **Bot** page in the Discord Developer Portal.

Depending on the included source code, the bot may require access to certain Gateway Intents.

Common settings may include:

- Server Members Intent
- Message Content Intent
- Presence Intent

Only enable the intents required by the code.

For a staff clock bot, **Server Members Intent** may be required if the bot needs to locate members, roles, usernames, or member information.

**Message Content Intent** may be required only if the bot reads ordinary typed messages. Slash-command-only bots may not need it.

After changing an intent setting, save your changes.

---

## 🔗 Invite the Bot to Your Server

Discord applications now commonly use the **Installation** section to configure how an application is installed.

1. Open your application in the Discord Developer Portal.
2. Open **Installation**.
3. Enable installation for a Discord server or guild.
4. Select the appropriate installation contexts.
5. Add the required scopes.

Common scopes include:

```text
bot
applications.commands
```

The `bot` scope adds the bot account to the server.

The `applications.commands` scope allows slash commands to be installed.

### Recommended Permissions

The exact permissions required depend on the source code and your server configuration.

Grimwood Clock may need:

- View Channels
- Send Messages
- Embed Links
- Read Message History
- Use Application Commands
- Add Reactions
- Manage Messages, only if the code edits or removes bot messages
- Manage Nicknames, only if the code changes staff nicknames
- Manage Roles, only if the code assigns or removes status roles

Do not grant unnecessary permissions.

Administrator permission may make initial testing easier, but it gives the bot extremely broad access. For a public or production server, use only the permissions the bot genuinely requires.

After configuring installation:

1. Copy the installation link.
2. Open the link in your browser.
3. Select your Discord server.
4. Review the permissions.
5. Select **Authorize**.
6. Complete the verification challenge if shown.

The bot may appear offline until the source code is running.

---

## 🪪 Find Discord IDs

Grimwood Clock uses Discord IDs to identify the correct server, channels, and administrators.

Discord IDs are long numbers, such as:

```text
123456789012345678
```

### Enable Developer Mode

In Discord:

1. Open **User Settings**.
2. Open **Advanced**.
3. Enable **Developer Mode**.

Developer Mode allows you to copy server, channel, role, and user IDs.

### Copy the Server ID

1. Right-click the server icon or server name.
2. Select **Copy Server ID**.
3. Use this number for:

```env
GUILD_ID=YOUR_SERVER_ID
```

Discord internally refers to a server as a **guild**. Therefore, `GUILD_ID` simply means the Discord Server ID.

### Copy the Clock Channel ID

1. Right-click the channel where staff will use Grimwood Clock.
2. Select **Copy Channel ID**.
3. Use this number for:

```env
CLOCK_CHANNEL_ID=YOUR_CLOCK_CHANNEL_ID
```

### Copy the Archive Channel ID

1. Right-click the channel where archived clock records should be posted.
2. Select **Copy Channel ID**.
3. Use this number for:

```env
ARCHIVE_CHANNEL_ID=YOUR_ARCHIVE_CHANNEL_ID
```

### Copy an Administrator User ID

1. Right-click the approved administrator's Discord profile.
2. Select **Copy User ID**.
3. Use this number for:

```env
ADMIN_USER_IDS=YOUR_DISCORD_USER_ID
```

When multiple IDs are supported by the code, enter them using the format expected in `index.js`. Many projects use comma-separated IDs:

```env
ADMIN_USER_IDS=111111111111111111,222222222222222222
```

Do not add spaces unless the code supports them.

---

## 📁 Project Files Explained

This repository includes several files. Each one has a different purpose.

### `index.js`

```text
index.js
```

This is the main source-code file for the bot.

It normally contains:

- Discord client setup
- Slash-command definitions
- Button interactions
- Clock-in and clock-out logic
- Status handling
- Permission checks
- Channel checks
- Data saving
- Archive handling
- Login code
- Error handling

This is the main file Node.js runs when starting the bot.

You normally do not paste this code into a file called `Name.js`.

The correct main filename for this version is:

```text
index.js
```

If you import the entire repository, `index.js` should already exist and should not need to be created manually.

---

### `package.json`

```text
package.json
```

This file describes the Node.js project.

It normally contains:

- The project name
- The project version
- Required packages
- Start commands
- Runtime information
- Project metadata

Node.js and services such as Replit read this file to understand what packages must be installed.

Do not delete it.

---

### `package-lock.json`

```text
package-lock.json
```

This file records the exact package versions installed for the project.

It helps produce a more consistent installation on another computer or hosting service.

Do not manually edit this file unless you understand npm dependency management.

Running:

```bash
npm install
```

may update it automatically.

---

### `.gitignore`

```text
.gitignore
```

This file tells GitHub and Git which files should not be uploaded or tracked.

It should normally include:

```gitignore
.env
node_modules/
```

This helps prevent the private `.env` file and the large dependency folder from being uploaded.

A `.gitignore` file does not erase a secret that was already uploaded. If a real token was previously committed, reset the token and remove the exposed information from the repository history.

---

### `.replit`

```text
.replit
```

This file contains configuration used by Replit.

It may define:

- Which file is run
- Which command starts the app
- Language settings
- Replit workspace configuration

This file is useful when importing the repository into Replit.

It may not be required when using another hosting provider.

---

### `generated-icon.png`

```text
generated-icon.png
```

This is an image asset associated with the project.

It may be used as:

- The bot's Discord profile image
- A repository image
- A project icon

The bot can operate without it unless `index.js` directly uses the image.

---

### `data/`

```text
data/
```

This folder may contain stored clock records, configuration, or generated data.

The exact contents depend on the version of the bot.

Be careful before uploading real data because it may contain:

- Discord user IDs
- Usernames
- Work times
- Staff statuses
- Archived records

---

### `clock_data.json`

```text
clock_data.json
```

This file may store current or historical clock information.

Possible information includes:

- Who is clocked in
- Clock-in timestamps
- Clock-out timestamps
- Current status
- Break status
- Lunch status

The bot may create or update this file automatically.

---

### `clockdata.json`

```text
clockdata.json
```

This appears to be another clock-data file used by this version of the project.

Because both `clock_data.json` and `clockdata.json` are included, do not delete either file without first checking which filename is referenced inside `index.js`.

Search `index.js` for:

```text
clock_data.json
```

and:

```text
clockdata.json
```

That will show which file is actively used.

---

### `clock_archive_state.json`

```text
clock_archive_state.json
```

This file may track archive activity, such as:

- Which records have already been archived
- The most recent archive date
- Whether an archive task has already run
- The last stored archive state

The bot may update this file automatically.

---

## 🌐 Environment Variables

Environment variables store settings that should not be hardcoded into the public source code.

The Grimwood Clock configuration uses the following values:

```env
DISCORD_TOKEN=INSERT_YOUR_BOT_TOKEN_HERE
CLIENT_ID=INSERT_CLIENT_ID_HERE
ADMIN_USER_IDS=INSERT_DISCORD_USER_ID_HERE
ARCHIVE_CHANNEL_ID=INSERT_ARCHIVE_CHANNEL_ID_HERE
CLOCK_CHANNEL_ID=INSERT_CLOCK_CHANNEL_ID_HERE
TZ=America/New_York
GUILD_ID=INSERT_GUILD_ID_HERE
```

### `DISCORD_TOKEN`

```env
DISCORD_TOKEN=INSERT_YOUR_BOT_TOKEN_HERE
```

This is the private bot token from the Discord Developer Portal.

It allows the program to log in as the bot.

Keep it secret.

---

### `CLIENT_ID`

```env
CLIENT_ID=INSERT_CLIENT_ID_HERE
```

This is the Discord Application ID.

The code may use it to register slash commands for the correct application.

---

### `ADMIN_USER_IDS`

```env
ADMIN_USER_IDS=INSERT_DISCORD_USER_ID_HERE
```

This identifies the Discord users who have administrative access inside the bot.

It may allow approved users to access management commands even if Discord roles are changed.

For multiple users, the code may support comma-separated IDs:

```env
ADMIN_USER_IDS=111111111111111111,222222222222222222
```

Check `index.js` before changing the format.

---

### `ARCHIVE_CHANNEL_ID`

```env
ARCHIVE_CHANNEL_ID=INSERT_ARCHIVE_CHANNEL_ID_HERE
```

This identifies the Discord channel where archive records or completed clock information may be posted.

---

### `CLOCK_CHANNEL_ID`

```env
CLOCK_CHANNEL_ID=INSERT_CLOCK_CHANNEL_ID_HERE
```

This identifies the main Discord channel used for Grimwood Clock.

Depending on the code, the bot may restrict clock interactions to this channel.

---

### `TZ`

```env
TZ=America/New_York
```

This controls the timezone used by the bot.

The default value is:

```text
America/New_York
```

This represents Eastern Time and automatically handles standard-time and daylight-saving changes when supported by the runtime.

Other examples include:

```env
TZ=America/Chicago
TZ=America/Denver
TZ=America/Los_Angeles
TZ=UTC
```

Use a valid IANA timezone name.

---

### `GUILD_ID`

```env
GUILD_ID=INSERT_GUILD_ID_HERE
```

This is the Discord Server ID.

Discord calls a server a **guild** internally.

The code may use this value to:

- Register slash commands in one server
- Find server members
- Find channels
- Restrict the bot to a selected server
- Load commands more quickly during development

---

## 📝 Create the Environment File

The private environment file must be named exactly:

```text
.env
```

It must not be named:

```text
folder.env
folder.evn
env.txt
.env.txt
```

A misspelled filename prevents the bot from loading the values.

### Correct `.env` Example

```env
DISCORD_TOKEN=YOUR_PRIVATE_BOT_TOKEN
CLIENT_ID=YOUR_APPLICATION_ID
ADMIN_USER_IDS=YOUR_DISCORD_USER_ID
ARCHIVE_CHANNEL_ID=YOUR_ARCHIVE_CHANNEL_ID
CLOCK_CHANNEL_ID=YOUR_CLOCK_CHANNEL_ID
TZ=America/New_York
GUILD_ID=YOUR_DISCORD_SERVER_ID
```

Each variable name should appear only once.

Incorrect:

```env
DISCORD_TOKEN=DISCORD_TOKEN=YOUR_TOKEN
CLIENT_ID=CLIENT_ID=YOUR_ID
```

Correct:

```env
DISCORD_TOKEN=YOUR_TOKEN
CLIENT_ID=YOUR_ID
```

Do not place quotation marks around the values unless the code specifically requires them.

---

## 📥 Download or Clone the Repository

You may download the repository manually:

1. Open the GitHub repository.
2. Select the green **Code** button.
3. Select **Download ZIP**.
4. Save the ZIP file.
5. Right-click the downloaded ZIP.
6. Select **Extract All**.
7. Open the extracted project folder.

You may also clone it using Git:

```bash
git clone YOUR_REPOSITORY_URL
```

---

## 📦 Install and Run the Bot

This is a Node.js project.

Open a terminal inside the project folder and install the dependencies:

```bash
npm install
```

This reads `package.json` and installs the required packages.

Start the bot using:

```bash
node index.js
```

The project may also support:

```bash
npm start
```

Check the `scripts` section of `package.json` to determine whether `npm start` has been configured.

When the bot starts successfully, the console should show a login or ready message.

The bot should then appear online in Discord.

---

## 🟦 Using Replit

Replit can import a public GitHub repository.

1. Visit:

   https://replit.com/import

2. Select the option to import from GitHub.

3. Paste the GitHub repository URL or connect your GitHub account.

4. Select or import the Grimwood Clock repository.

5. Wait for Replit to create the project.

6. Confirm that the following files exist:

```text
index.js
package.json
package-lock.json
.gitignore
.replit
```

7. Add the private environment variables using Replit's Secrets or environment-variable tool.

Add these keys individually:

```text
DISCORD_TOKEN
CLIENT_ID
ADMIN_USER_IDS
ARCHIVE_CHANNEL_ID
CLOCK_CHANNEL_ID
TZ
GUILD_ID
```

Enter only the value in each secret field.

For example:

Key:

```text
CLIENT_ID
```

Value:

```text
123456789012345678
```

Do not enter this as the value:

```text
CLIENT_ID=123456789012345678
```

The secret key and secret value are entered separately in Replit.

8. Allow Replit to install the packages.

If packages do not install automatically, open the console or shell and run:

```bash
npm install
```

9. Run the project.

If Replit asks which file to run, select:

```text
index.js
```

10. Review the console for errors.

11. Check Discord to confirm the bot is online.

Replit may stop an app when it is inactive unless a suitable deployment or hosting option is used. Consult Replit's current hosting documentation for available plans and deployment behavior.

---

## 💻 Using Another Code Editor

You can also use Visual Studio Code or another code editor.

1. Install Node.js:

   https://nodejs.org/

2. Download and extract this repository.

3. Open the extracted folder in your code editor.

4. Create a private `.env` file in the same main folder as `index.js`.

Your folder should resemble:

```text
Grimwood-Clock/
├── data/
├── .env
├── .gitignore
├── .replit
├── clock_archive_state.json
├── clock_data.json
├── clockdata.json
├── generated-icon.png
├── index.js
├── package-lock.json
├── package.json
└── README.md
```

5. Fill in the `.env` values.

6. Open a terminal in that folder.

7. Install dependencies:

```bash
npm install
```

8. Start the bot:

```bash
node index.js
```

Keep the terminal running while you want the bot to remain online.

Closing the terminal or shutting down the computer will normally stop the bot.

---

## 💾 Data and Archive Files

Grimwood Clock uses local JSON files.

JSON files are plain-text data files that the bot can read and update.

The bot may use them to remember clock data after a restart.

Do not manually change these files while the bot is running unless you understand the expected format.

An incorrect comma, quotation mark, bracket, or property name may make a JSON file unreadable.

Before making manual changes:

1. Stop the bot.
2. Create a backup copy of the JSON file.
3. Make the change carefully.
4. Validate the JSON.
5. Restart the bot.
6. Check the console for errors.

### Resetting Data

Deleting or clearing data files may permanently erase clock history.

Before resetting anything:

- Back up the entire project.
- Back up the JSON files.
- Confirm which file is actively used by `index.js`.
- Do not delete real staff records accidentally.

---

## 🧭 Slash Commands and Discord Commands

The bot may register slash commands when it starts.

Slash commands appear in Discord when a user types:

```text
/
```

Command registration may be restricted by:

```env
GUILD_ID=YOUR_SERVER_ID
```

Guild-based command registration is normally useful during development because commands may appear in the selected server more quickly than globally registered commands.

If commands do not appear:

1. Confirm the bot was invited with the `applications.commands` scope.
2. Confirm `CLIENT_ID` is correct.
3. Confirm `GUILD_ID` is correct.
4. Confirm the bot is inside that server.
5. Restart the bot.
6. Review the console for registration errors.
7. Confirm the application and token belong to the same Discord application.

The exact command names are defined inside `index.js`.

Search the file for terms such as:

```text
SlashCommandBuilder
setName
interactionCreate
customId
```

These sections show the commands, buttons, and interactions used by the bot.

---

## 🔄 Updating the Bot

When replacing files with a newer version:

1. Stop the bot.
2. Back up your `.env` file.
3. Back up all JSON data files.
4. Replace the source-code files.
5. Do not overwrite your private `.env` unless necessary.
6. Run:

```bash
npm install
```

7. Restart the bot.
8. Test every major feature.

A safe update backup should include:

```text
.env
clock_archive_state.json
clock_data.json
clockdata.json
data/
```

---

## 🛠️ Troubleshooting

### The Bot Is Offline

Check:

- Is the program running?
- Is `DISCORD_TOKEN` correct?
- Was the token reset?
- Does the token belong to this application?
- Is the `.env` filename correct?
- Is the hosting service active?
- Are there errors in the console?

---

### “Token Invalid” or Login Failed

Possible causes:

- The token was copied incorrectly.
- The token was reset.
- There are extra spaces.
- `DISCORD_TOKEN=` was entered twice.
- The token belongs to another Discord application.
- The `.env` file is not being loaded.

Correct:

```env
DISCORD_TOKEN=YOUR_TOKEN
```

Incorrect:

```env
DISCORD_TOKEN=DISCORD_TOKEN=YOUR_TOKEN
```

---

### The Wrong Bot Logs In

This normally means the token belongs to a different Discord application.

1. Open the intended application in the Discord Developer Portal.
2. Open **Bot**.
3. Copy or reset that application's token.
4. Replace `DISCORD_TOKEN`.
5. Restart the project.

---

### Slash Commands Do Not Appear

Check:

```env
CLIENT_ID=YOUR_APPLICATION_ID
GUILD_ID=YOUR_SERVER_ID
```

Also confirm:

- The IDs contain numbers only.
- The bot is installed in the correct server.
- The installation included `applications.commands`.
- The command-registration code ran successfully.
- The console does not show a Discord API error.

---

### Missing Channel Error

Check:

```env
CLOCK_CHANNEL_ID=YOUR_CLOCK_CHANNEL_ID
ARCHIVE_CHANNEL_ID=YOUR_ARCHIVE_CHANNEL_ID
```

Confirm:

- The channels still exist.
- The IDs are correct.
- The bot can view the channels.
- The bot can send messages in the channels.
- The bot is inside the same server.

---

### Administrator Commands Do Not Work

Check:

```env
ADMIN_USER_IDS=YOUR_DISCORD_USER_ID
```

Confirm:

- You copied a User ID, not a role or channel ID.
- Multiple IDs use the format expected by the code.
- There are no accidental spaces.
- The bot has been restarted after changing the value.

---

### The Bot Cannot Write Data

Check:

- The data folder exists.
- The JSON files exist if required.
- The hosting service allows file writes.
- The JSON is valid.
- The bot has not been started in a read-only environment.
- The console is not showing a file-permission error.

Some hosting systems use temporary file storage. Data may disappear after a restart or redeployment unless permanent storage or a database is configured.

---

### `Cannot Find Module`

Run:

```bash
npm install
```

Then restart:

```bash
node index.js
```

Also confirm that `package.json` is present.

---

### The Bot Starts and Immediately Stops

Review the console.

Possible causes include:

- Invalid token
- Missing environment variable
- Missing npm package
- Syntax error
- Invalid JSON
- Incorrect Node.js version
- Discord API permission error
- Incorrect `.env` filename

---

## 🔒 Privacy and Data Responsibility

This project may process Discord user information and staff clock records.

A person who installs and operates this bot is responsible for:

- Informing users that clock information is being stored
- Protecting staff data
- Limiting access to archive channels
- Following applicable platform rules
- Following applicable privacy and employment requirements
- Removing outdated records when appropriate
- Securing backups
- Avoiding public publication of private staff data

Before publishing your own copy, inspect the following:

```text
data/
clock_archive_state.json
clock_data.json
clockdata.json
```

Remove real records, real Discord user IDs, usernames, timestamps, or private organizational information before making a repository public.

Consider replacing live data with safe empty files such as:

```json
{}
```

or:

```json
[]
```

Use whichever structure the code expects.

---

## 🧪 Testing Checklist

Before using Grimwood Clock with real staff, test it in a private Discord server.

Confirm that:

- [ ] The bot logs in correctly
- [ ] The correct bot account appears online
- [ ] Slash commands appear
- [ ] The clock channel is detected
- [ ] The archive channel is detected
- [ ] Approved administrators are recognized
- [ ] Regular users cannot access restricted commands
- [ ] Clock-in works
- [ ] Clock-out works
- [ ] Break status works
- [ ] Lunch status works
- [ ] Off-duty status works
- [ ] Data survives a normal restart
- [ ] Archive records are sent correctly
- [ ] Time displays in the selected timezone
- [ ] No real token appears in GitHub
- [ ] No private staff data appears in GitHub

---

## 🧑‍💻 Customization

You may customize your own copy by editing `index.js`.

Possible customizations include:

- Bot name
- Status labels
- Embed wording
- Channel names
- Timezone
- Administrative users
- Button labels
- Slash-command names
- Branding
- Icons
- Logging behavior
- Archive behavior

Back up the working version before modifying the source code.

Changes to command names may require the commands to be registered again.

---

## 📌 Repository Notes

This repository is an archived or publicly shared source-code release.

It is not automatically connected to the original private Grimwood Forest Discord server.

Installing the source code does not provide access to:

- The original Discord server
- Original staff records
- Private channels
- Private environment variables
- The original bot token
- Private leadership systems
- Paid hosting services
- Ongoing private support

Each installer must create and manage their own Discord application, server configuration, hosting environment, and data.

---

## 🏷️ Original Project Information

**Project Name:** Grimwood Clock  
**Project Type:** Discord staff clock and status bot  
**Runtime:** Node.js  
**Primary File:** `index.js`  
**Primary Platform:** Discord  
**Recommended Beginner Editor:** Replit  
**Original Use:** Grimwood Forest Creative & Operations  

---

## ✍️ Credits

Originally designed and developed for Grimwood Forest Creative & Operations.

Original development and maintenance credited to:

```text
officialdarkevilpark
```

The project has been preserved as source code so it may be reviewed, archived, learned from, or adapted for another Discord community.

---

## ⚠️ Disclaimer

This software is provided as-is.

The original developer does not guarantee:

- Continuous operation
- Compatibility with future Discord API changes
- Compatibility with every hosting provider
- Permanent data storage
- Protection from user configuration mistakes
- Recovery of deleted records
- Free hosting availability
- Ongoing maintenance or technical support

Anyone using or modifying the project assumes responsibility for:

- Bot configuration
- Discord permissions
- Hosting costs
- Data protection
- Token security
- Server moderation
- Code changes
- Backups
- Compliance with Discord's rules

Discord, GitHub, Replit, and Node.js are separate platforms and are not owned or operated by this project's original developer.

---

## 📚 Official Resources

### Discord

- Developer Portal:  
  https://discord.com/developers/home

- Applications:  
  https://discord.com/developers/applications

- Discord Developer Documentation:  
  https://discord.com/developers/docs/intro

- Discord Developer Terms:  
  https://discord.com/developers/docs/policies-and-agreements/developer-terms-of-service

### Replit

- Replit Home:  
  https://replit.com/

- Import a Repository:  
  https://replit.com/import

- Replit Documentation:  
  https://docs.replit.com/

### GitHub

- GitHub Home:  
  https://github.com/

- GitHub README Documentation:  
  https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes

### Node.js

- Node.js Home:  
  https://nodejs.org/

- npm Documentation:  
  https://docs.npmjs.com/

---

## ✅ Final Setup Summary

To operate your own Grimwood Clock bot:

1. Download or import this repository.
2. Create a Discord application.
3. Create the bot account.
4. copy the bot token.
5. Copy the Application ID.
6. Invite the bot with the required scopes and permissions.
7. Enable Discord Developer Mode.
8. Copy your server and channel IDs.
9. Create a private `.env` file or hosting secrets.
10. Add all required environment variables.
11. Run `npm install`.
12. Start the bot with `node index.js`.
13. Test everything in a private server.
14. Protect the token and staff records.
15. Back up the JSON data regularly.

---

**Grimwood Clock — Staff status and clock management for Discord communities.**
