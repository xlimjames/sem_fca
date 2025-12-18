const HTTPClient = require("./utils/http");
const boxLog = require("./utils/boxLog");
const MessagingAPI = require("./apis/messaging");
const ThreadsAPI = require("./apis/threads");
const UsersAPI = require("./apis/users");
const PostingAPI = require("./apis/posting");

class SemFCA {
    constructor(options = {}) {
        this.options = {
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            ...options
        };
        this.http = new HTTPClient(this.options);
        this.isLoggedIn = false;
        this.userID = null;

        this.messaging = new MessagingAPI(this, this.http);
        this.threads = new ThreadsAPI(this, this.http);
        this.users = new UsersAPI(this, this.http);
        this.posting = new PostingAPI(this, this.http);
    }

    async login(email, password, appState = null) {
        try {
            boxLog("SEM-FCA", "Logging in to Facebook...", "setup");

            if (appState) {
                boxLog("Auth", "Using appState for authentication", "loaded");
                this.http.setCookies(appState);
            } else {
                boxLog("Auth", `Attempting login with email: ${email}`, "configuration");
                const loginForm = { email, pass: password, login: "Log In" };
                await this.http.post("https://www.facebook.com/login.php", loginForm);
            }

            this.isLoggedIn = true;
            this.userID = email.split("@")[0];
            boxLog("SEM-FCA", "Successfully logged in!", "loaded");
            return { success: true, userID: this.userID };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async logout() {
        try {
            boxLog("Logout", "Logging out from Facebook...", "error");
            await this.http.post("https://www.facebook.com/logout.php");
            this.isLoggedIn = false;
            this.userID = null;
            return { success: true };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    getAppState() {
        if (!this.isLoggedIn) {
            throw new Error("Not logged in");
        }
        return this.http.getCookies().map(c => ({
            key: c.key,
            value: c.value,
            domain: c.domain,
            path: c.path,
            expires: c.expires
        }));
    }

    setAppState(appState) {
        if (!Array.isArray(appState)) {
            throw new Error("appState must be an array");
        }
        this.http.setCookies(appState.map(c => `${c.key}=${c.value}`).join("; "));
    }

    async getCurrentUserID() {
        return this.userID;
    }

    async getCurrentUser() {
        if (!this.userID) throw new Error("Not logged in");
        return await this.users.getUserInfo(this.userID);
    }
}

module.exports = SemFCA;
module.exports.boxLog = boxLog;
