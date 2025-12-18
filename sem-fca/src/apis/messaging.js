const boxLog = require("../utils/boxLog");

class MessagingAPI {
    constructor(client, http) {
        this.client = client;
        this.http = http;
    }

    async sendMessage(threadID, message, options = {}) {
        try {
            boxLog("sendMessage", `Sending to ${threadID}`, "bot");
            const form = {
                thread_fbid: threadID,
                body: typeof message === "string" ? message : message.body || "",
                ...options
            };
            const response = await this.http.post("https://www.facebook.com/messaging/send/", form);
            return { success: true, threadID, message, timestamp: Date.now() };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async editMessage(messageID, newText, threadID) {
        try {
            boxLog("editMessage", `Updating message ${messageID}`, "bot");
            const form = { message_id: messageID, new_body: newText };
            const response = await this.http.post("https://www.facebook.com/messaging/edit_message/", form);
            return { success: true, messageID, newText };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unsendMessage(messageID) {
        try {
            boxLog("unsendMessage", `Removing message ${messageID}`, "bot");
            const form = { message_ids: [messageID] };
            const response = await this.http.post("https://www.facebook.com/messaging/unsend_message/", form);
            return { success: true, messageID };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async markAsRead(threadID) {
        try {
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/mark_thread_read/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async markAsSeen(threadID) {
        try {
            const form = { thread_id: threadID };
            await this.http.post("https://www.facebook.com/messaging/mark_seen/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async sendTypingIndicator(threadID, state = true) {
        try {
            boxLog("typing", state ? "User is typing..." : "User stopped typing", "server");
            const form = { thread_fbid: threadID, typing_status: state ? 1 : 0 };
            await this.http.post("https://www.facebook.com/messaging/typ/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async setMessageReaction(messageID, reaction) {
        try {
            boxLog("reaction", `Setting ${reaction} on ${messageID}`, "bot");
            const form = { message_id: messageID, reaction };
            await this.http.post("https://www.facebook.com/messaging/set_reaction/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async sendSticker(threadID, stickerID) {
        try {
            boxLog("sticker", `Sending sticker ${stickerID}`, "bot");
            const form = { thread_fbid: threadID, sticker_id: stickerID };
            await this.http.post("https://www.facebook.com/messaging/send/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async shareURL(threadID, url, title = "", description = "") {
        try {
            boxLog("share", `Sharing ${url}`, "bot");
            const form = { thread_fbid: threadID, share_url: url, title, description };
            await this.http.post("https://www.facebook.com/messaging/share_url/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async setCustomNickname(threadID, nickname, userID) {
        try {
            boxLog("nickname", `Setting ${nickname} for user ${userID}`, "bot");
            const form = { thread_fbid: threadID, nickname, participant_id: userID };
            await this.http.post("https://www.facebook.com/messaging/set_nickname/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async setThreadColor(threadID, color) {
        try {
            boxLog("color", `Setting thread color to ${color}`, "bot");
            const form = { thread_fbid: threadID, color };
            await this.http.post("https://www.facebook.com/messaging/set_thread_color/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async setThreadEmoji(threadID, emoji) {
        try {
            boxLog("emoji", `Setting thread emoji to ${emoji}`, "bot");
            const form = { thread_fbid: threadID, emoji };
            await this.http.post("https://www.facebook.com/messaging/set_emoji/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }
}

module.exports = MessagingAPI;
