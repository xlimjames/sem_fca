const SemFCA = require('sem-fca');
const fs = require('fs');
const path = require('path');
const gradient = require('gradient-string');
const chalk = require('chalk');

// Load config
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf-8'));

// Global variables
global.config = config;
global.commands = new Map();
global.listeners = {};
global.cooldowns = new Map();

// BoxLog utility
function boxLog(title, message, theme = 'bot') {
    const themes = {
        bot: '#7D4FFF',
        loaded: '#FFA500',
        setup: '#00FF00',
        error: '#FF0000',
        server: '#FF1493',
        start: '#00BFFF',
        configuration: '#9370DB'
    };
    
    const color = themes[theme] || themes.bot;
    const box = gradient(color)(
        `╔${'═'.repeat(50)}╗\n║ ${title.padEnd(48)} ║\n║ ${message.padEnd(48)} ║\n╚${'═'.repeat(50)}╝`
    );
    console.log(box);
}

// Load commands
function loadCommands() {
    const commandDir = path.join(__dirname, 'commands');
    if (!fs.existsSync(commandDir)) {
        fs.mkdirSync(commandDir, { recursive: true });
        boxLog('Commands', 'Commands folder created', 'setup');
        return;
    }

    const files = fs.readdirSync(commandDir).filter(f => f.endsWith('.js'));
    let loadedCount = 0;

    files.forEach(file => {
        try {
            const command = require(path.join(commandDir, file));
            if (command.config && command.run) {
                global.commands.set(command.config.name, command);
                loadedCount++;
            }
        } catch (error) {
            boxLog('Error', `Failed to load ${file}: ${error.message}`, 'error');
        }
    });

    boxLog('Commands', `Loaded ${loadedCount} commands successfully`, 'loaded');
}

// Load event listeners
function loadListeners(api) {
    const eventDir = path.join(__dirname, 'events');
    if (!fs.existsSync(eventDir)) {
        fs.mkdirSync(eventDir, { recursive: true });
        boxLog('Events', 'Events folder created', 'setup');
        return;
    }

    const files = fs.readdirSync(eventDir).filter(f => f.endsWith('.js'));
    let loadedCount = 0;

    files.forEach(file => {
        try {
            const listener = require(path.join(eventDir, file));
            if (listener.config && listener.run) {
                api.listen((err, event) => {
                    if (err) return;
                    listener.run({ api, event, config });
                });
                loadedCount++;
            }
        } catch (error) {
            boxLog('Error', `Failed to load event ${file}: ${error.message}`, 'error');
        }
    });

    boxLog('Events', `Loaded ${loadedCount} event listeners`, 'loaded');
}

// Cookie refresher
function setupCookieRefresher(api) {
    if (!config.cookieRefresh.enabled) return;

    setInterval(() => {
        try {
            boxLog('Refresh', 'Refreshing session cookies...', 'configuration');
            // Cookies refresh automatically, but we can add manual refresh here if needed
        } catch (error) {
            boxLog('Error', `Cookie refresh failed: ${error.message}`, 'error');
        }
    }, config.cookieRefresh.interval);

    boxLog('Cookie', 'Auto-refresh enabled', 'loaded');
}

// Scheduled messages
function setupScheduledMessages(api) {
    if (!config.scheduledMessages.enabled || config.scheduledMessages.messages.length === 0) {
        return;
    }

    setInterval(() => {
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        config.scheduledMessages.messages.forEach(msg => {
            if (msg.time === currentTime && msg.threadIDs && msg.threadIDs.length > 0) {
                msg.threadIDs.forEach(threadID => {
                    try {
                        api.messaging.sendMessage(threadID, msg.text);
                        boxLog('Scheduled', `Message sent to ${threadID}`, 'bot');
                    } catch (error) {
                        boxLog('Error', `Failed to send scheduled message: ${error.message}`, 'error');
                    }
                });
            }
        });
    }, 60000); // Check every minute

    boxLog('Schedule', 'Scheduled messages initialized', 'loaded');
}

// Check if user is admin
function isAdmin(userID) {
    return config.admins.some(admin => admin.uid === userID);
}

// Handle incoming messages
async function handleMessage(api, event) {
    try {
        const { threadID, senderID, body, messageID } = event;

        if (!body) return;

        // Auto-reply to keywords
        if (config.autoReplyMessages.some(msg => body.toLowerCase().includes(msg))) {
            if (senderID !== api.userID) {
                api.messaging.sendMessage(config.autoReplyText, threadID, messageID);
                return;
            }
        }

        // Check if it's a command
        if (!body.startsWith(config.prefix)) {
            // Auto-chat when no command found
            if (Math.random() < 0.1) { // 10% chance to respond
                const responses = [
                    'I didn\'t understand that command. Type !help for available commands!',
                    'Hmm, that\'s not a command I recognize. Use !help to see what I can do!'
                ];
                api.messaging.sendMessage(responses[Math.floor(Math.random() * responses.length)], threadID, messageID);
            }
            return;
        }

        const args = body.slice(config.prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();
        const command = global.commands.get(commandName);

        if (!command) {
            api.messaging.sendMessage(
                `❌ Command "${commandName}" not found.\n\nUse ${config.prefix}help to see all commands.`,
                threadID,
                messageID
            );
            return;
        }

        // Check permissions
        if (command.config.hasPermission === 1 && !isAdmin(senderID)) {
            api.messaging.sendMessage('❌ You do not have permission to use this command.', threadID, messageID);
            return;
        }

        // Check cooldown
        const cooldownKey = `${commandName}-${senderID}`;
        const now = Date.now();
        const cooldownTime = global.cooldowns.get(cooldownKey);

        if (cooldownTime && now - cooldownTime < command.config.cooldowns * 1000) {
            const remaining = Math.ceil((command.config.cooldowns * 1000 - (now - cooldownTime)) / 1000);
            api.messaging.sendMessage(
                `⏱️ Please wait ${remaining}s before using this command again.`,
                threadID,
                messageID
            );
            return;
        }

        global.cooldowns.set(cooldownKey, now);

        // Execute command
        await command.run({ api, event, args, config });
    } catch (error) {
        boxLog('Error', `Command execution failed: ${error.message}`, 'error');
    }
}

// Main bot initialization
async function startBot() {
    try {
        boxLog('SEM-BOT', `Starting ${config.botName} v${config.botVersion}`, 'start');

        // Initialize API
        const api = new SemFCA();

        // Load appState
        const sessionFile = path.join(__dirname, 'appstate.json');
        if (!fs.existsSync(sessionFile)) {
            boxLog('ERROR', 'appstate.json not found. Please extract from sem-fca first!', 'error');
            process.exit(1);
        }

        const appState = JSON.parse(fs.readFileSync(sessionFile, 'utf-8'));
        await api.login(null, null, appState);

        boxLog('Connected', `Logged in as ${api.userID}`, 'loaded');

        // Load commands and events
        loadCommands();
        loadListeners(api);

        // Setup features
        setupCookieRefresher(api);
        setupScheduledMessages(api);

        // Listen for messages
        api.listen((err, event) => {
            if (err) {
                boxLog('Listen Error', err.message, 'error');
                return;
            }

            if (event.type === 'message' || event.type === 'message_reply') {
                handleMessage(api, event);
            }
        });

        boxLog('Ready', `${config.botName} is ready!`, 'bot');
        console.log(`\n✅ Bot is running. Press Ctrl+C to stop.\n`);

    } catch (error) {
        boxLog('FATAL', error.message, 'error');
        process.exit(1);
    }
}

// Start the bot
startBot();
