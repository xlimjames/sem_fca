const HTTPClient = require("./utils/http");
const boxLog = require("./utils/boxLog");
const MessagingAPI = require("./apis/messaging");
const ThreadsAPI = require("./apis/threads");
const UsersAPI = require("./apis/users");
const PostingAPI = require("./apis/posting");
const fs = require("fs");
const path = require("path");

class SemFCA {
    constructor(options = {}) {
        this.options = {
            userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            ...options
        };
        this.http = new HTTPClient(this.options);
        this.isLoggedIn = false;
        this.userID = null;
        this.fb_dtsg = null;
        this.jazoest = null;

        this.messaging = new MessagingAPI(this, this.http);
        this.threads = new ThreadsAPI(this, this.http);
        this.users = new UsersAPI(this, this.http);
        this.posting = new PostingAPI(this, this.http);
    }

    async login(email, password, appState = null) {
        try {
            boxLog("SEM-FCA", "Authenticating Facebook...", "setup");

            if (appState) {
                boxLog("Auth", "Restoring session from appState", "loaded");
                
                // Handle both array and filepath appState
                if (typeof appState === "string") {
                    try {
                        this.http.loadCookies(appState);
                        boxLog("Auth", "Cookies loaded from file", "loaded");
                    } catch (e) {
                        throw new Error("Failed to load appState file: " + e.message);
                    }
                } else if (Array.isArray(appState)) {
                    this.http.setCookies(appState);
                } else if (typeof appState === "object") {
                    this.http.setCookies(appState);
                }

                // Extract userID from c_user cookie
                this.userID = this._extractUserIDFromCookies();
                if (!this.userID) {
                    throw new Error("Invalid appState: c_user cookie not found. Session may be expired.");
                }

                // Validate session is still active
                try {
                    const response = await this.http.get("https://www.facebook.com/");
                    if (response.status === 401 || response.body.includes("login")) {
                        throw new Error("Session invalid or expired");
                    }
                    this._extractSessionData(response.body);
                } catch (e) {
                    throw new Error("Session validation failed: " + e.message);
                }

                boxLog("Auth", `Session restored for user: ${this.userID}`, "loaded");
            } else {
                if (!email || !password) {
                    throw new Error("Email and password required when not using appState");
                }
                boxLog("Auth", `Attempting email/password login...`, "configuration");
                
                // Get initial page to extract DTSG token
                const initResponse = await this.http.get("https://www.facebook.com/login.php");
                this._extractSessionData(initResponse.body);

                const loginData = {
                    email,
                    pass: password,
                    login: "Log In",
                    locale: "en_US",
                    timezone: "-300"
                };

                const loginResponse = await this.http.post("https://www.facebook.com/login.php", loginData);
                
                if (loginResponse.status >= 400) {
                    throw new Error("Login failed: Invalid credentials or account locked");
                }

                this.userID = this._extractUserIDFromCookies();
                if (!this.userID) {
                    throw new Error("Login successful but unable to extract user ID");
                }

                this._extractSessionData(loginResponse.body);
                boxLog("Auth", "Login successful", "loaded");
            }

            this.isLoggedIn = true;
            boxLog("SEM-FCA", `✓ Connected as ${this.userID}`, "loaded");
            return { success: true, userID: this.userID };
        } catch (error) {
            this.isLoggedIn = false;
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    _extractUserIDFromCookies() {
        try {
            const cookies = this.http.getCookies();
            for (const cookie of cookies) {
                if (cookie.key === "c_user" && cookie.value) {
                    return cookie.value;
                }
            }
        } catch (e) {
            // ignore
        }
        return null;
    }

    _extractSessionData(html) {
        if (!html) return;

        // Extract fb_dtsg token
        const dtsgMatch = html.match(/"fb_dtsg":"([^"]+)"/);
        if (dtsgMatch && dtsgMatch[1]) {
            this.fb_dtsg = dtsgMatch[1];
        }

        // Extract jazoest token
        const jazoestMatch = html.match(/"jazoest":(\d+)/);
        if (jazoestMatch && jazoestMatch[1]) {
            this.jazoest = jazoestMatch[1];
        }
    }

    async logout() {
        try {
            boxLog("Logout", "Signing out from Facebook...", "error");
            const logoutUrl = `https://www.facebook.com/logout.php?next=${encodeURIComponent("https://www.facebook.com")}`;
            await this.http.get(logoutUrl);
            this.isLoggedIn = false;
            this.userID = null;
            this.http.clearCookies();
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
        const cookies = this.http.getCookies();
        return cookies.map(c => ({
            key: c.key,
            value: c.value,
            domain: c.domain || ".facebook.com",
            path: c.path || "/",
            expires: c.expires,
            secure: c.secure !== false,
            httpOnly: c.httpOnly !== false
        }));
    }

    setAppState(appState) {
        if (typeof appState === "string") {
            // Treat as filepath
            this.http.loadCookies(appState);
        } else if (Array.isArray(appState)) {
            this.http.setCookies(appState);
        } else if (typeof appState === "object") {
            this.http.setCookies(appState);
        } else {
            throw new Error("appState must be an array, object, or filepath string");
        }
    }

    async saveSession(filepath) {
        if (!this.isLoggedIn) {
            throw new Error("Not logged in");
        }
        try {
            this.http.saveCookies(filepath);
            boxLog("Session", `Saved to ${filepath}`, "loaded");
            return { success: true, file: filepath };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async restoreSession(filepath) {
        try {
            this.http.loadCookies(filepath);
            this.userID = this._extractUserIDFromCookies();
            this.isLoggedIn = !!this.userID;
            boxLog("Session", `Restored from ${filepath}`, "loaded");
            return { success: true, userID: this.userID };
        } catch (error) {
            boxLog("ERROR", error.message, "error");
            throw error;
        }
    }

    async getCurrentUserID() {
        if (!this.isLoggedIn) throw new Error("Not logged in");
        return this.userID;
    }

    async getCurrentUser() {
        if (!this.userID) throw new Error("Not logged in");
        return await this.users.getUserInfo(this.userID);
    }

    isAuthenticated() {
        return this.isLoggedIn && !!this.userID;
    }
}

module.exports = SemFCA;
module.exports.boxLog = boxLog;
