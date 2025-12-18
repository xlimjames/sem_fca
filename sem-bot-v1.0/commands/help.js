module.exports.config = {
    name: "help",
    version: "1.0.0",
    hasPermission: 0,
    credits: "SEM-BOT",
    description: "Display all available commands",
    commandCategory: "system",
    usages: "[command name]",
    cooldowns: 3
};

module.exports.run = async ({ api, event, args, config }) => {
    const { threadID, messageID } = event;
    const prefix = config.prefix;
    const commands = global.commands;

    if (args[0]) {
        const cmdName = args[0].toLowerCase();
        const cmd = commands.get(cmdName);

        if (!cmd) {
            return api.messaging.sendMessage(
                `❌ Command "${cmdName}" not found.\n\nUse ${prefix}help to see all commands.`,
                threadID,
                messageID
            );
        }

        let message = `╔════════════════════════════╗\n`;
        message += `║ COMMAND INFO\n`;
        message += `╠════════════════════════════╣\n`;
        message += `║ Name: ${cmd.config.name}\n`;
        message += `║ Description: ${cmd.config.description}\n`;
        message += `║ Category: ${cmd.config.commandCategory}\n`;
        message += `║ Usage: ${prefix}${cmd.config.name} ${cmd.config.usages}\n`;
        message += `║ Cooldown: ${cmd.config.cooldowns}s\n`;
        message += `║ Permission: ${cmd.config.hasPermission === 0 ? "Everyone" : "Admin Only"}\n`;
        message += `║ Version: ${cmd.config.version}\n`;
        message += `║ Credits: ${cmd.config.credits}\n`;
        message += `╚════════════════════════════╝`;

        return api.messaging.sendMessage(message, threadID, messageID);
    }

    const categories = {};

    commands.forEach((cmd, name) => {
        const category = cmd.config.commandCategory || "misc";
        if (!categories[category]) {
            categories[category] = [];
        }
        categories[category].push(name);
    });

    let message = `╔════════════════════════════╗\n`;
    message += `║ ${config.botName} - COMMAND LIST\n`;
    message += `╠════════════════════════════╣\n`;
    message += `║ Prefix: ${prefix}\n`;
    message += `║ Total Commands: ${commands.size}\n`;
    message += `╠════════════════════════════╣\n\n`;

    for (const [category, cmds] of Object.entries(categories)) {
        const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
        message += `📌 [${categoryName.toUpperCase()}]\n`;
        message += `  ${cmds.map(c => `${prefix}${c}`).join(" • ")}\n\n`;
    }

    message += `╠════════════════════════════╣\n`;
    message += `║ Type ${prefix}help [command] for details\n`;
    message += `╚════════════════════════════╝`;

    return api.messaging.sendMessage(message, threadID, messageID);
};
