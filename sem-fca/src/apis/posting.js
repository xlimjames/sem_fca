const boxLog = require("../utils/boxLog");

class PostingAPI {
    constructor(client, http) {
        this.client = client;
        this.http = http;
    }

    async createPost(content, options = {}) {
        try {
            boxLog("post", `Creating post: "${content.substring(0, 30)}..."`, "bot");
            const form = { status: content, ...options };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true, postID: Date.now().toString() };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async deletePost(postID) {
        try {
            boxLog("delete", `Deleting post ${postID}...`, "error");
            const form = { post_id: postID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async sharePost(postID, threadID, message = "") {
        try {
            boxLog("share", `Sharing post ${postID} to ${threadID}`, "bot");
            const form = { post_id: postID, thread_id: threadID, message };
            await this.http.post("https://www.facebook.com/messaging/share/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async likePost(postID) {
        try {
            boxLog("like", `Liking post ${postID}...`, "bot");
            const form = { post_id: postID, like_action: "true" };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async unlikePost(postID) {
        try {
            boxLog("unlike", `Unliking post ${postID}...`, "bot");
            const form = { post_id: postID, like_action: "false" };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async commentOnPost(postID, comment) {
        try {
            boxLog("comment", `Commenting on post ${postID}...`, "bot");
            const form = { post_id: postID, comment };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true, commentID: Date.now().toString() };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async deleteComment(commentID) {
        try {
            boxLog("delete", `Deleting comment ${commentID}...`, "error");
            const form = { comment_id: commentID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async createStory(content, options = {}) {
        try {
            boxLog("story", "Creating story...", "bot");
            const form = { story_content: content, ...options };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true, storyID: Date.now().toString() };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async deleteStory(storyID) {
        try {
            boxLog("delete", `Deleting story ${storyID}...`, "error");
            const form = { story_id: storyID };
            await this.http.post("https://www.facebook.com/api/graphql/", form);
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }
}

module.exports = PostingAPI;
