module.exports.config = {
    name: "addmembers",
    version: "1.0.0",
    hasPermission: 1,
    credits: "SEM-BOT",
    description: "Add members to the group",
    commandCategory: "admin",
    usages: "[userID] [userID2] ...",
    cooldowns: 5
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID, senderID } = event;

    if (args.length === 0) {
        return api.messaging.sendMessage(
            `❌ Usage: ${config.prefix}addmembers [userID] [userID2] ...`,
            threadID,
            messageID
        );
    }

    try {
        let addedCount = 0;
        let failedCount = 0;
        const addedUsers = [];

        for (const userID of args) {
            try {
                await api.threads.addUserToGroup(threadID, userID);
                addedCount++;
                const userInfo = await api.users.getUserInfo(userID);
                addedUsers.push(userInfo?.name || userID);
            } catch (error) {
                failedCount++;
            }
        }

        let message = `╔════════════════════════════╗\n`;
        message += `║ ADD MEMBERS RESULT\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ ✅ Added: ${addedCount}\n`;
        message += `║ ❌ Failed: ${failedCount}\n`;
        if (addedUsers.length > 0) {
            message += `║\n║ Added Users:\n`;
            addedUsers.forEach(user => {
                message += `║ • ${user}\n`;
            });
        }
        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);

    } catch (error) {
        return api.messaging.sendMessage(
            `❌ Error adding members: ${error.message}`,
            threadID,
            messageID
        );
    }
};
