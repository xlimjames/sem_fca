module.exports.config = {
    name: "kick",
    version: "1.0.0",
    hasPermission: 1,
    credits: "SEM-BOT",
    description: "Remove a member from the group",
    commandCategory: "admin",
    usages: "[userID or mention]",
    cooldowns: 5
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID, mentions } = event;

    if (args.length === 0 && Object.keys(mentions).length === 0) {
        return api.messaging.sendMessage(
            `❌ Usage: ${config.prefix}kick [userID or mention]`,
            threadID,
            messageID
        );
    }

    try {
        let userID = args[0];
        
        if (Object.keys(mentions).length > 0) {
            userID = Object.keys(mentions)[0];
        }

        const userInfo = await api.users.getUserInfo(userID);
        await api.threads.removeUserFromGroup(threadID, userID);

        let message = `╔════════════════════════════╗\n`;
        message += `║ MEMBER REMOVED\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ Name: ${userInfo?.name || userID}\n`;
        message += `║ UID: ${userID}\n`;
        message += `║ Reason: Admin Action\n`;
        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);

    } catch (error) {
        return api.messaging.sendMessage(
            `❌ Error kicking member: ${error.message}`,
            threadID,
            messageID
        );
    }
};
