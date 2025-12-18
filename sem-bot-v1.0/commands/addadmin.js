module.exports.config = {
    name: "addadmin",
    version: "1.0.0",
    hasPermission: 1,
    credits: "SEM-BOT",
    description: "Add a new admin to the bot",
    commandCategory: "admin",
    usages: "[userID] [optional: name]",
    cooldowns: 5
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID } = event;
    const configPath = require('path').join(__dirname, '../config.json');

    if (args.length === 0) {
        return api.messaging.sendMessage(
            `❌ Usage: ${config.prefix}addadmin [userID] [optional: name]`,
            threadID,
            messageID
        );
    }

    try {
        const userID = args[0];
        const name = args.slice(1).join(' ') || 'Admin';

        // Check if already admin
        if (config.admins.some(admin => admin.uid === userID)) {
            return api.messaging.sendMessage(
                `⚠️ ${userID} is already an admin!`,
                threadID,
                messageID
            );
        }

        // Add to config
        config.admins.push({ uid: userID, name });
        
        // Save to file
        const fs = require('fs');
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

        const userInfo = await api.users.getUserInfo(userID);
        const userName = userInfo?.name || userID;

        let message = `╔════════════════════════════╗\n`;
        message += `║ ADMIN ADDED\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ Name: ${userName}\n`;
        message += `║ UID: ${userID}\n`;
        message += `║ Title: ${name}\n`;
        message += `║ Total Admins: ${config.admins.length}\n`;
        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);

    } catch (error) {
        return api.messaging.sendMessage(
            `❌ Error adding admin: ${error.message}`,
            threadID,
            messageID
        );
    }
};
