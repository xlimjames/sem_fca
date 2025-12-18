# SEM-BOT v1.0

**Powerful Facebook Messenger Bot** using sem-fca with full command system, event listeners, scheduling, and admin features.

## Features

✅ **Command System** - Easy to create and manage commands  
✅ **Event Listeners** - Listen to any Facebook events  
✅ **Auto-Reply** - Respond to keywords automatically  
✅ **Scheduled Messages** - Send messages at specific times  
✅ **Admin System** - Permission-based command execution  
✅ **Cookie Refresher** - Keep sessions alive  
✅ **Cool Logging** - Beautiful gradient console output  
✅ **Config-Driven** - All settings in config.json  

## ⚡ QUICK INSTALLATION

### Step 1: Get appstate.json from sem-fca
```bash
unzip sem-fca.zip
cd sem-fca
npm install
node example.js
# Login with email/password → creates appstate.json
```

### Step 2: Copy appstate.json to sem-bot ROOT FOLDER
```bash
# IMPORTANT: Copy to the ROOT of sem-bot-v1.0
cp sem-fca/appstate.json sem-bot-v1.0/appstate.json

# Verify it's there
ls sem-bot-v1.0/appstate.json
```

**YOUR FILE STRUCTURE:**
```
sem-bot-v1.0/
├── appstate.json    ← MUST BE HERE!
├── index.js
├── config.json
├── package.json
├── commands/
└── events/
```

### Step 3: Install & Configure
```bash
cd sem-bot-v1.0
npm install
```

Edit `config.json`:
```json
{
  "prefix": "!",
  "admins": [
    {
      "uid": "YOUR_UID_HERE",    ← Change to YOUR Facebook UID
      "name": "Bot Owner"
    }
  ]
}
```

### Step 4: Start Bot
```bash
npm start
```

**See it working:**
```
╔════════════════════════════╗
║ Connected: Logged in as [YOUR_UID]
╚════════════════════════════╝
✅ Bot is running. Press Ctrl+C to stop.
```

**For detailed setup, see SETUP.md**

## Configuration

Edit `config.json`:

```json
{
  "prefix": "!",
  "botName": "SEM-BOT v1.0",
  "admins": [
    {
      "uid": "YOUR_UID_HERE",
      "name": "Bot Owner"
    }
  ],
  "autoReplyMessages": ["hi", "hello"],
  "autoReplyText": "Hello! I'm SEM-BOT 🤖. Type !help to see my commands!"
}
```

## Commands

### System Commands
- `!help [command]` - Show all commands or command info
- `!ping` - Check bot response time

### Utility Commands
- `!userinfo [userID]` - Get user information

### Admin Commands
- `!addmembers [userID]...` - Add members to group (admin only)
- `!addadmin [userID] [name]` - Add new admin (admin only)

## Creating Your Own Commands

### Command Structure

Create a new file in `commands/` folder:

```javascript
module.exports.config = {
    name: "mycommand",
    version: "1.0.0",
    hasPermission: 0,  // 0 = everyone, 1 = admin only
    credits: "YOUR_NAME",
    description: "Command description",
    commandCategory: "utility",
    usages: "[usage example]",
    cooldowns: 5  // seconds
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID, senderID } = event;
    
    // Your command logic here
    await api.messaging.sendMessage('Hello!', threadID, messageID);
};
```

### Command Properties

- `name` - Command name (lowercase)
- `hasPermission` - 0: Everyone, 1: Admin only
- `description` - What the command does
- `commandCategory` - Category (system, utility, admin, etc.)
- `usages` - Usage example
- `cooldowns` - Seconds between uses
- `credits` - Who created it

## Creating Event Listeners

Create a file in `events/` folder:

```javascript
module.exports.config = {
    name: "myevent",
    version: "1.0.0"
};

module.exports.run = async ({ api, event, config }) => {
    if (event.type === 'message') {
        console.log('New message:', event.body);
    }
};
```

## Features Explained

### Auto-Reply
Responds to keywords automatically:
```json
"autoReplyMessages": ["hi", "hello"],
"autoReplyText": "Hello! Type !help for commands!"
```

### Scheduled Messages
Send messages at specific times:
```json
"scheduledMessages": {
    "enabled": true,
    "messages": [
        {
            "time": "06:00",
            "text": "Good morning!",
            "threadIDs": ["123456789"]
        }
    ]
}
```

### Cookie Refresher
Keeps session alive automatically:
```json
"cookieRefresh": {
    "enabled": true,
    "interval": 3600000  // 1 hour in milliseconds
}
```

### Admin Permissions
Add admins to config:
```json
"admins": [
    {
        "uid": "100000000000000",
        "name": "Bot Owner"
    },
    {
        "uid": "100000000000001",
        "name": "Co-Admin"
    }
]
```

## API Reference

### Messaging
```javascript
await api.messaging.sendMessage(threadID, message);
await api.messaging.editMessage(messageID, newText);
await api.messaging.unsendMessage(messageID);
await api.messaging.setMessageReaction(messageID, emoji);
```

### Threads
```javascript
const threads = await api.threads.getThreadList(20);
const history = await api.threads.getThreadHistory(threadID, 30);
await api.threads.addUserToGroup(threadID, userID);
await api.threads.removeUserFromGroup(threadID, userID);
```

### Users
```javascript
const user = await api.users.getUserInfo(userID);
await api.users.blockUser(userID);
await api.users.addFriend(userID);
```

## Troubleshooting

### "appstate.json not found"
Generate it from sem-fca first, then copy to bot directory.

### "Invalid appState"
AppState might be expired. Get a fresh one from sem-fca.

### Commands not loading
Check that files are in `commands/` folder and have `.js` extension.

### Bot not responding
- Check console for errors
- Ensure admin UID is correct in config
- Make sure appState is valid

## Performance Tips

1. Use AppState instead of password for faster login
2. Batch message sends when possible
3. Add cooldowns to prevent spam
4. Use event filtering to reduce listener overhead

## Credits

- **Bot Framework:** SEM-BOT v1.0
- **Messaging API:** sem-fca (facebook.com/imlimsemaj)
- **Logging:** gradient-string, chalk

## License

MIT License - For educational purposes only

## Support

For issues:
1. Check console error messages
2. Verify config.json is valid JSON
3. Ensure appstate.json is fresh
4. Check Node.js is up to date
