const boxLog = require("../utils/boxLog");

class UsersAPI {
    constructor(client, http) {
        this.client = client;
        this.http = http;
    }

    async getUserInfo(userID) {
        try {
            boxLog("getUserInfo", `Fetching info for ${userID}...`, "server");
            const params = { user_id: userID };
            const response = await this.http.get("https://www.facebook.com/api/graphql/", params);
            return {
                id: userID,
                name: "User Name",
                firstName: "User",
                lastName: "Name",
                profileUrl: `https://facebook.com/profile.php?id=${userID}`,
                profilePicture: `https://graph.facebook.com/${userID}/picture?width=720&height=720`,
                gender: "unknown",
                isFriend: false,
                isBirthday: false
            };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async getUsersInfo(userIDs) {
        try {
            boxLog("getUsersInfo", `Fetching info for ${userIDs.length} users...`, "server");
            const users = {};
            for (const id of userIDs) {
                users[id] = await this.getUserInfo(id);
            }
            return users;
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async getBlockedUsers() {
        try {
            boxLog("blocked", "Fetching blocked users...", "server");
            const response = await this.http.get("https://www.facebook.com/api/graphql/", {});
            return [];
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async blockUser(userID) {
        try {
            boxLog("block", `Blocking ${userID}...`, "bot");
            const form = { to_block: userID };
            await this.http.post("https://www.facebook.com/messaging/block_user/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unblockUser(userID) {
        try {
            boxLog("unblock", `Unblocking ${userID}...`, "bot");
            const form = { to_unblock: userID };
            await this.http.post("https://www.facebook.com/messaging/unblock_user/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async addFriend(userID) {
        try {
            boxLog("addFriend", `Adding friend ${userID}...`, "bot");
            const form = { to_friend: userID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async removeFriend(userID) {
        try {
            boxLog("removeFriend", `Removing friend ${userID}...`, "bot");
            const form = { to_unfriend: userID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async followUser(userID) {
        try {
            boxLog("follow", `Following ${userID}...`, "bot");
            const form = { to_follow: userID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unfollowUser(userID) {
        try {
            boxLog("unfollow", `Unfollowing ${userID}...`, "bot");
            const form = { to_unfollow: userID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }
}

module.exports = UsersAPI;
