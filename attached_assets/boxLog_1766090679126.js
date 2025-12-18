const gradient = require("gradient-string");
const chalk = require("chalk");

const colorThemes = {
    loaded: ["#FF8C00", "#FFA500", "#FFB347", "#FFC87C"],
    configuration: ["#9370DB", "#B19CD9", "#C8B3E6", "#DCC9F0"],
    setup: ["#00FF00", "#32CD32", "#7FFF00", "#ADFF2F"],
    bot: ["#8B008B", "#9932CC", "#BA55D3", "#DA70D6"],
    server: ["#FF1493", "#FF69B4", "#FFB6C1", "#FFC0CB"],
    start: ["#00FF00", "#32CD32", "#7FFF00", "#ADFF2F"],
    error: ["#E82525", "#F91D63", "#FF4056"],
    errordesc: ["#E825A4", "#F91DA5", "#FF3ED8"],
    default: ["#A125E8", "#F51DF9", "#FF4093"]
};

function boxLog(title, descriptionOrTheme, themeName) {
    const termWidth = process.stdout.columns || 80;
    const minWidth = 50;

    // Determine mode:
    // If 3 arguments → title + description + theme
    // If 2 arguments → title only with theme
    const isTitleOnly = themeName === undefined;

    if (isTitleOnly) {
        // TITLE ONLY MODE
        const titleText = title.toUpperCase();
        const currentTheme =
            colorThemes[descriptionOrTheme?.toLowerCase()] ||
            colorThemes["default"];
        const gradientTheme = gradient(currentTheme);

        const width = Math.min(
            Math.max(minWidth, titleText.length + 4),
            termWidth - 2
        );
        const paddingLeft = Math.floor((width - titleText.length) / 2);
        const paddingRight = width - titleText.length - paddingLeft;

        const topLine = "┌" + "─".repeat(width) + "┐";
        const bottomLine = "└" + "─".repeat(width) + "┘";
        const middleLine =
            gradientTheme("│") +
            " ".repeat(paddingLeft) +
            chalk.bold(gradientTheme(titleText)) +
            " ".repeat(paddingRight) +
            gradientTheme("│");

        console.log(chalk.bold(gradientTheme(topLine)));
        console.log(middleLine);
        console.log(chalk.bold(gradientTheme(bottomLine)));
    } else {
        // TITLE + DESCRIPTION MODE
        const titleText = title;
        const description = descriptionOrTheme;
        const currentTheme =
            colorThemes[themeName?.toLowerCase()] || colorThemes["default"];
        const gradientTheme = gradient(currentTheme);

        const contentWidth = Math.max(
            titleText.length + 4,
            description.length + 4
        );
        const width = Math.min(Math.max(minWidth, contentWidth), termWidth - 2);

        const titlePaddingLeft = Math.floor((width - titleText.length - 2) / 2);
        const titlePaddingRight =
            width - titleText.length - 2 - titlePaddingLeft;

        // Wrap description
        const wrappedDescription = [];
        for (let i = 0; i < description.length; i += width) {
            wrappedDescription.push(description.slice(i, i + width));
        }

        const topLine =
            "┌" +
            "─".repeat(titlePaddingLeft) +
            " " +
            titleText +
            " " +
            "─".repeat(titlePaddingRight) +
            "┐";
        const bottomLine = "└" + "─".repeat(width) + "┘";

        console.log(chalk.bold(gradientTheme(topLine)));

        // Centered description
        wrappedDescription.forEach(line => {
            const paddingLeft = Math.floor((width - line.length) / 2);
            const paddingRight = width - line.length - paddingLeft;
            console.log(
                gradientTheme("│") +
                    " ".repeat(paddingLeft) +
                    chalk.bold.white(line) +
                    " ".repeat(paddingRight) +
                    gradientTheme("│")
            );
        });

        console.log(chalk.bold(gradientTheme(bottomLine)));
    }
}

module.exports = boxLog;
