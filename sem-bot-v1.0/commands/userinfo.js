module.exports.config = {
    name: "userinfo",
    version: "1.0.0",
    hasPermission: 0,
    credits: "SEM-BOT",
    description: "Get user information",
    commandCategory: "utility",
    usages: "[userID or mention]",
    cooldowns: 5
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID, senderID, mentions } = event;

    try {
        let userID = senderID;

        // Check if user mentioned someone
        if (Object.keys(mentions).length > 0) {
            userID = Object.keys(mentions)[0];
        } else if (args[0]) {
            userID = args[0];
        }

        // Get user info
        const userInfo = await api.users.getUserInfo(userID);
        
        if (!userInfo) {
            return api.messaging.sendMessage('❌ User not found.', threadID, messageID);
        }

        let message = `╔════════════════════════════╗\n`;
        message += `║ USER INFORMATION\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ Name: ${userInfo.name || 'Unknown'}\n`;
        message += `║ UID: ${userInfo.id || userID}\n`;
        message += `║ Type: ${userInfo.type || 'User'}\n`;
        message += `║ URL: https://facebook.com/${userInfo.id || userID}\n`;
        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);

    } catch (error) {
        return api.messaging.sendMessage(
            `❌ Error getting user info: ${error.message}`,
            threadID,
            messageID
        );
    }
};
