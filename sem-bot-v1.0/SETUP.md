# SEM-BOT v1.0 - SETUP GUIDE

## ⚡ QUICK SETUP (5 MINUTES)

### STEP 1: Get appstate.json from sem-fca

```bash
# Extract sem-fca
unzip sem-fca.zip
cd sem-fca
npm install

# Run example.js to get appstate
node example.js
# Follow the prompts to login with email/password
# This will create appstate.json in sem-fca folder
```

After running, you'll have: **sem-fca/appstate.json**

### STEP 2: PUT appstate.json in sem-bot-v1.0 ROOT FOLDER

```bash
# IMPORTANT: Copy appstate.json to sem-bot root
cp sem-fca/appstate.json sem-bot-v1.0/appstate.json

# Verify it's there
ls sem-bot-v1.0/appstate.json
# Should show: sem-bot-v1.0/appstate.json
```

**YOUR FILE STRUCTURE SHOULD LOOK LIKE THIS:**
```
sem-bot-v1.0/
├── appstate.json          ✅ PUT IT HERE!
├── index.js
├── config.json
├── package.json
├── README.md
├── commands/
├── events/
└── data/
```

### STEP 3: Install & Configure

```bash
cd sem-bot-v1.0
npm install
```

Edit `config.json`:
```json
{
  "prefix": "!",
  "botName": "SEM-BOT v1.0",
  "admins": [
    {
      "uid": "YOUR_UID_HERE",    ← Change this to YOUR Facebook UID
      "name": "Bot Owner"
    }
  ]
}
```

### STEP 4: START THE BOT!

```bash
npm start
```

You should see:
```
╔════════════════════════════╗
║ SEM-BOT - Starting SEM-BOT v1.0
╠════════════════════════════╣
║ Logged in as [YOUR_UID]
╚════════════════════════════╝

✅ Bot is running. Press Ctrl+C to stop.
```

---

## 📍 WHERE DOES appstate.json GO?

**SIMPLE ANSWER: Put it in the sem-bot-v1.0 root folder (same folder as index.js)**

```
SEM-BOT-v1.0/
├── appstate.json    ← HERE! Same level as index.js
├── index.js
├── config.json
└── ...
```

NOT in:
- ❌ commands/ folder
- ❌ events/ folder
- ❌ data/ folder
- ❌ nested anywhere

**Just: /sem-bot-v1.0/appstate.json**

---

## 🔄 How AppState Login Works

1. **First Time:** Get appstate from sem-fca using email/password
2. **Save:** Copy appstate.json to sem-bot folder
3. **Every Launch:** Bot uses appstate to login (NO PASSWORD NEEDED!)
4. **Stay Logged In:** Same session, 24/7

---

## ❓ Troubleshooting

### Error: "appstate.json not found"
```
❌ appstate.json not found
```
**FIX:** Make sure you copied the file to the bot root folder:
```bash
cp sem-fca/appstate.json sem-bot-v1.0/appstate.json
ls -la sem-bot-v1.0/appstate.json
```

### Error: "Invalid appState"
```
❌ Invalid appState: c_user cookie not found
```
**FIX:** appstate.json is expired. Get a fresh one:
```bash
cd sem-fca
node example.js  # Login again
cp appstate.json ../sem-bot-v1.0/
```

### Bot says "Not logged in"
**FIX:** Make sure appstate.json is in the RIGHT place:
```bash
# This should NOT be empty
cat sem-bot-v1.0/appstate.json
```

---

## 💡 TIPS

✅ **Keep appstate.json Safe** - It's like a password! Don't share it.

✅ **Refresh Periodically** - Get a fresh appstate every month:
```bash
cd sem-fca && node example.js && cp appstate.json ../sem-bot-v1.0/
```

✅ **For Termux (Android):**
```bash
# Transfer appstate.json to your phone
# Put it in /data/data/com.termux/files/home/sem-bot-v1.0/

cd ~/sem-bot-v1.0
npm install
npm start
```

---

## 📋 Complete File Checklist

Before running bot, verify you have:
- [x] sem-bot-v1.0/ folder
- [x] appstate.json IN THE ROOT of sem-bot-v1.0
- [x] index.js present
- [x] config.json present and configured
- [x] commands/ folder with command files
- [x] node_modules/ (after npm install)
- [x] config.json updated with YOUR UID

Then: `npm start`

---

## 🚀 READY?

```bash
cd sem-bot-v1.0
npm install
npm start
```

Your bot is running! Type `!help` in any chat! 🤖
