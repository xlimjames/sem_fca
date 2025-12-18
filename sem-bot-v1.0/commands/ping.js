module.exports.config = {
    name: "ping",
    version: "1.0.0",
    hasPermission: 0,
    credits: "SEM-BOT",
    description: "Check bot response time",
    commandCategory: "utility",
    usages: "",
    cooldowns: 2
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID } = event;
    const startTime = Date.now();

    try {
        const response = await api.messaging.sendMessage('🔍 Pinging...', threadID);
        const endTime = Date.now();
        const responseTime = endTime - startTime;

        let message = `╔════════════════════════════╗\n`;
        message += `║ PING RESULT\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ Response Time: ${responseTime}ms\n`;
        message += `║ Status: ${responseTime < 100 ? '🟢 Excellent' : responseTime < 500 ? '🟡 Good' : '🔴 Slow'}\n`;
        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);
    } catch (error) {
        return api.messaging.sendMessage(`❌ Ping failed: ${error.message}`, threadID, messageID);
    }
};
