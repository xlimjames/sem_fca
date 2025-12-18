module.exports.config = {
    name: "status",
    version: "1.0.0",
    hasPermission: 0,
    credits: "SEM-BOT",
    description: "Check bot status and statistics",
    commandCategory: "system",
    usages: "",
    cooldowns: 3
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID } = event;
    const os = require('os');
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    let message = `╔════════════════════════════╗\n`;
    message += `║ ${config.botName} STATUS\n`;
    message += `╠════════════════════════════╣\n`;
    message += `║ Bot Name: ${config.botName}\n`;
    message += `║ Version: ${config.botVersion}\n`;
    message += `║ Prefix: ${config.prefix}\n`;
    message += `║ Total Commands: ${global.commands.size}\n`;
    message += `║ Total Admins: ${config.admins.length}\n`;
    message += `║ Uptime: ${hours}h ${minutes}m ${seconds}s\n`;
    message += `║ Memory: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)}MB\n`;
    message += `║ Status: 🟢 Online\n`;
    message += `╚════════════════════════════╝`;

    return api.messaging.sendMessage(message, threadID, messageID);
};
