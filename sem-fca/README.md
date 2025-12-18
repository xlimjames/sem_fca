# SEM-FCA - Complete Facebook Chat API

A comprehensive, feature-complete Facebook Chat API library with gradient logging, real-time messaging, thread management, user interactions, and posting capabilities.

**By:** [imlimsemaj](https://facebook.com/imlimsemaj)

## Features

✅ **Messaging** - Send, edit, unsend, reactions, stickers, typing indicators  
✅ **Threads** - Get list, history, archive, mute, pin, manage members  
✅ **Users** - Get info, block, friend, follow, unfollow  
✅ **Posting** - Create posts, comments, stories, like, share  
✅ **Gradient Logging** - Beautiful colored logs with boxLog  
✅ **Session Management** - AppState support for session persistence  
✅ **TypeScript Support** - Full type definitions included  

## Installation

```bash
npm install sem-fca
```

## Quick Start

```javascript
const SemFCA = require('sem-fca');
const { boxLog } = require('sem-fca');

const api = new SemFCA();

// Login with credentials
await api.login('your-email@example.com', 'your-password');

// OR use saved appState for faster login
await api.login(null, null, savedAppState);

boxLog('Connected', 'Ready to use!', 'loaded');

// Send a message
await api.messaging.sendMessage('123456789', 'Hello world!');

// Get thread list
const threads = await api.threads.getThreadList(20);

// Get user info
const userInfo = await api.users.getUserInfo('123456789');

// Mark as read
await api.threads.markAsRead('123456789');

// Logout
await api.logout();
```

## API Documentation

### Authentication

```javascript
// Login with email & password
await api.login(email, password);

// Login with appState
const appState = api.getAppState();
await api.logout();
// ... later
await api.login(null, null, appState);

// Get current user
const user = await api.getCurrentUser();
```

### Messaging

```javascript
// Send message
await api.messaging.sendMessage(threadID, "Hello!");

// Edit message
await api.messaging.editMessage(messageID, "Updated text");

// React to message
await api.messaging.setMessageReaction(messageID, "😂");

// Typing indicator
await api.messaging.sendTypingIndicator(threadID, true);
await api.messaging.sendTypingIndicator(threadID, false);

// Unsend message
await api.messaging.unsendMessage(messageID);

// Set thread color
await api.messaging.setThreadColor(threadID, "#0084FF");

// Set nickname
await api.messaging.setCustomNickname(threadID, "My Friend", userID);
```

### Threads

```javascript
// Get conversations
const threads = await api.threads.getThreadList(20);

// Get thread info
const info = await api.threads.getThreadInfo(threadID);

// Get message history
const history = await api.threads.getThreadHistory(threadID, 30);

// Mute/unmute
await api.threads.muteThread(threadID, 3600); // 1 hour
await api.threads.unmuteThread(threadID);

// Archive/unarchive
await api.threads.archiveThread(threadID);
await api.threads.unarchiveThread(threadID);

// Pin/unpin
await api.threads.pinThread(threadID);
await api.threads.unpinThread(threadID);

// Add/remove members
await api.threads.addUserToGroup(threadID, userID);
await api.threads.removeUserFromGroup(threadID, userID);

// Leave thread
await api.threads.leaveThread(threadID);
```

### Users

```javascript
// Get user info
const user = await api.users.getUserInfo(userID);

// Get multiple users
const users = await api.users.getUsersInfo([id1, id2, id3]);

// Friend management
await api.users.addFriend(userID);
await api.users.removeFriend(userID);

// Follow/unfollow
await api.users.followUser(userID);
await api.users.unfollowUser(userID);

// Block/unblock
await api.users.blockUser(userID);
await api.users.unblockUser(userID);

// Get blocked users
const blocked = await api.users.getBlockedUsers();
```

### Posting

```javascript
// Create post
await api.posting.createPost("Check this out!");

// Comment on post
await api.posting.commentOnPost(postID, "Nice post!");

// React to post
await api.posting.likePost(postID);
await api.posting.unlikePost(postID);

// Share post to thread
await api.posting.sharePost(postID, threadID);

// Delete post/comment
await api.posting.deletePost(postID);
await api.posting.deleteComment(commentID);

// Stories
await api.posting.createStory(content);
await api.posting.deleteStory(storyID);
```

## Gradient Themes

Use boxLog with different themes:

```javascript
const { boxLog } = require('sem-fca');

boxLog('Title', 'loaded');           // Orange
boxLog('Title', 'setup');            // Green
boxLog('Title', 'bot');              // Dark Magenta
boxLog('Title', 'server');           // Pink
boxLog('Title', 'error');            // Red
boxLog('Title', 'configuration');    // Purple

// With description
boxLog('Welcome', 'Your message here', 'loaded');
```

## Session Management

```javascript
// Save session for later use
const appState = api.getAppState();
fs.writeFileSync('session.json', JSON.stringify(appState));

// Restore session
const savedState = JSON.parse(fs.readFileSync('session.json'));
api.setAppState(savedState);
await api.login(null, null, savedState);
```

## Error Handling

```javascript
try {
    await api.messaging.sendMessage(threadID, message);
} catch (error) {
    boxLog('Error', error.message, 'error');
}
```

## License

MIT License - See LICENSE file

## Credits

Created by [imlimsemaj](https://facebook.com/imlimsemaj)

## Disclaimer

This library is for educational purposes. Use responsibly and in accordance with Facebook's Terms of Service. The authors are not responsible for any misuse.
