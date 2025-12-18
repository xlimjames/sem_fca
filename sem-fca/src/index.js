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
                boxLog("Auth", "Restoring session from appState", "loaded");
                // Restore cookies from appState
                if (Array.isArray(appState)) {
                    for (const cookie of appState) {
                        if (cookie.key && cookie.value) {
                            try {
                                this.http.jar.setCookieSync(`${cookie.key}=${cookie.value}`, "https://www.facebook.com");
                            } catch (e) {
                                // continue on cookie errors
                            }
                        }
                    }
                }
                // Extract userID from cookies
                this.userID = this._extractUserIDFromCookies() || "user";
                boxLog("Auth", `Restored session for user: ${this.userID}`, "loaded");
            } else {
                if (!email || !password) {
                    throw new Error("Email and password required when not using appState");
                }
                boxLog("Auth", `Attempting login with email: ${email}`, "configuration");
                const loginForm = { email, pass: password, login: "Log In" };
                const response = await this.http.post("https://www.facebook.com/login.php", loginForm);
                this.userID = email.split("@")[0];
                boxLog("Auth", "New session created", "loaded");
            }

            this.isLoggedIn = true;
            boxLog("SEM-FCA", "Successfully logged in!", "loaded");
            return { success: true, userID: this.userID };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    _extractUserIDFromCookies() {
        try {
            const cookies = this.http.jar.getCookiesSync(new URL("https://www.facebook.com"));
            for (const cookie of cookies) {
                if (cookie.key === "c_user") {
                    return cookie.value;
                }
            }
        } catch (e) {
            // ignore
        }
        return null;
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
        try {
            const cookies = this.http.jar.getCookiesSync(new URL("https://www.facebook.com"));
            return cookies.map(c => ({
                key: c.key,
                value: c.value,
                domain: c.domain || ".facebook.com",
                path: c.path || "/",
                expires: c.expires
            }));
        } catch (e) {
            return [];
        }
    }

    setAppState(appState) {
        if (!Array.isArray(appState)) {
            throw new Error("appState must be an array");
        }
        for (const cookie of appState) {
            if (cookie.key && cookie.value) {
                try {
                    this.http.jar.setCookieSync(`${cookie.key}=${cookie.value}`, "https://www.facebook.com");
                } catch (e) {
                    // continue on errors
                }
            }
        }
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
