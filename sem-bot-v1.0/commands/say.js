module.exports.config = {
    name: "say",
    version: "1.0.0",
    hasPermission: 1,
    credits: "SEM-BOT",
    description: "Make the bot say something",
    commandCategory: "admin",
    usages: "[message]",
    cooldowns: 2
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID } = event;

    if (args.length === 0) {
        return api.messaging.sendMessage(
            `❌ Usage: ${config.prefix}say [message]`,
            threadID,
            messageID
        );
    }

    try {
        const message = args.join(' ');
        return api.messaging.sendMessage(message, threadID, messageID);

    } catch (error) {
        return api.messaging.sendMessage(
            `❌ Error: ${error.message}`,
            threadID,
            messageID
        );
    }
};
