module.exports.config = {
    name: "admins",
    version: "1.0.0",
    hasPermission: 0,
    credits: "SEM-BOT",
    description: "Show all bot admins",
    commandCategory: "system",
    usages: "",
    cooldowns: 3
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID } = event;

    try {
        let message = `╔════════════════════════════╗\n`;
        message += `║ BOT ADMINISTRATORS\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ Total: ${config.admins.length}\n`;
        message += `╠════════════════════════════╣\n`;

        for (const admin of config.admins) {
            const userInfo = await api.users.getUserInfo(admin.uid);
            message += `║ 👤 ${userInfo?.name || admin.name || 'Unknown'}\n`;
            message += `║    UID: ${admin.uid}\n`;
            message += `║    Role: ${admin.name}\n\n`;
        }

        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);

    } catch (error) {
        return api.messaging.sendMessage(
            `❌ Error fetching admins: ${error.message}`,
            threadID,
            messageID
        );
    }
};
