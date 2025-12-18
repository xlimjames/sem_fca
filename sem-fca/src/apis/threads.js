const boxLog = require("../utils/boxLog");

class ThreadsAPI {
    constructor(client, http) {
        this.client = client;
        this.http = http;
    }

    async getThreadList(limit = 20, offset = 0) {
        try {
            boxLog("getThreadList", `Fetching ${limit} threads...`, "server");
            const params = { limit, offset };
            const response = await this.http.get("https://www.facebook.com/api/graphql/", params);
            return { success: true, threads: [] };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async getThreadInfo(threadID) {
        try {
            boxLog("getThreadInfo", `Loading thread ${threadID}...`, "server");
            const params = { thread_id: threadID };
            const response = await this.http.get("https://www.facebook.com/api/graphql/", params);
            return {
                threadID,
                name: "Thread",
                participants: [],
                messageCount: 0,
                timestamp: Date.now()
            };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async getThreadHistory(threadID, limit = 20, timestamp = null) {
        try {
            boxLog("history", `Getting ${limit} messages from ${threadID}`, "server");
            const params = { thread_id: threadID, limit, timestamp };
            const response = await this.http.get("https://www.facebook.com/api/graphql/", params);
            return { threadID, messages: [], hasMore: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async muteThread(threadID, muteSeconds = null) {
        try {
            boxLog("mute", `Muting thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID, mute_seconds: muteSeconds || -1 };
            await this.http.post("https://www.facebook.com/messaging/mute_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unmuteThread(threadID) {
        try {
            boxLog("unmute", `Unmuting thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/unmute_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async archiveThread(threadID) {
        try {
            boxLog("archive", `Archiving thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/archive_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unarchiveThread(threadID) {
        try {
            boxLog("unarchive", `Unarchiving thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/unarchive_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async deleteThread(threadID) {
        try {
            boxLog("delete", `Deleting thread ${threadID}`, "error");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/delete_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async leaveThread(threadID) {
        try {
            boxLog("leave", `Leaving thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/leave_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async pinThread(threadID) {
        try {
            boxLog("pin", `Pinning thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/pin_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unpinThread(threadID) {
        try {
            boxLog("unpin", `Unpinning thread ${threadID}`, "bot");
            const form = { thread_fbid: threadID };
            await this.http.post("https://www.facebook.com/messaging/unpin_thread/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async addUserToGroup(threadID, userID) {
        try {
            boxLog("addMember", `Adding ${userID} to ${threadID}`, "bot");
            const form = { thread_fbid: threadID, to_add: [userID] };
            await this.http.post("https://www.facebook.com/messaging/add_members/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async removeUserFromGroup(threadID, userID) {
        try {
            boxLog("removeMember", `Removing ${userID} from ${threadID}`, "bot");
            const form = { thread_fbid: threadID, to_remove: [userID] };
            await this.http.post("https://www.facebook.com/messaging/remove_members/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }
}

module.exports = ThreadsAPI;
