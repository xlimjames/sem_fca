# SEM-FCA - Simplified Facebook Chat API

A lightweight, original Facebook Chat API library with beautiful gradient logging and anti-detection capabilities.

**Credits:** [imlimsemaj](https://facebook.com/imlimsemaj)

## Features

- 🎨 **Gradient Logging** - Beautiful boxLog system with customizable color themes
- 📱 **Facebook Integration** - Full chat API support
- 🔒 **Anti-Detection** - Built-in protection against detection
- ⚡ **Lightweight** - Minimal dependencies
- 🎯 **Easy to Use** - Simple API for common tasks

## Installation

```bash
npm install sem-fca
```

## Quick Start

```javascript
const SemFCA = require('sem-fca');
const { boxLog } = require('sem-fca');

const api = new SemFCA();

// Initialize with credentials
await api.init({
  email: 'your-email@example.com',
  password: 'your-password'
});

// Log with gradient theme
boxLog('Bot Started', 'start');

// Send a message
await api.sendMessage('threadID', 'Hello!');

// Listen to messages
api.listen(async (data) => {
  console.log(`Message from ${data.senderID}: ${data.body}`);
});
```

## Gradient Themes

The `boxLog` function supports multiple gradient themes:

- `loaded` - Orange gradient
- `configuration` - Purple gradient
- `setup` - Green gradient
- `bot` - Dark magenta gradient
- `server` - Pink gradient
- `start` - Green gradient
- `error` - Red gradient
- `errordesc` - Pink error gradient
- `default` - Purple/pink gradient

### Usage Examples

```javascript
const { boxLog } = require('sem-fca');

// Title only
boxLog('SEM-FCA', 'setup');

// Title with description
boxLog('Welcome', 'You are connected to the server', 'server');

// Error message
boxLog('Error', 'Connection failed', 'error');
```

## API Reference

### SemFCA Class

#### Constructor
```javascript
const api = new SemFCA(options);
```

#### Methods

- `init(credentials)` - Initialize the API with credentials
- `sendMessage(threadID, message)` - Send a message
- `getThreadList()` - Get list of conversations
- `getUserInfo(userID)` - Get user information
- `listen(callback)` - Listen to incoming messages
- `logout()` - Disconnect from Facebook

## License

MIT License - See LICENSE file for details

## Credits

Created by [imlimsemaj](https://facebook.com/imlimsemaj)

## Disclaimer

This library is for educational purposes. Use responsibly and in accordance with Facebook's Terms of Service.
