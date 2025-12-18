const axios = require("axios");
const { CookieJar } = require("tough-cookie");
const { wrapper } = require("axios-cookiejar-support");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const client = axios.create();
wrapper(client);

class HTTPClient {
    constructor(options = {}) {
        this.jar = new CookieJar();
        this.client = client;
        this.client.defaults.jar = this.jar;
        this.client.defaults.withCredentials = true;
        this.client.defaults.timeout = options.timeout || 30000;
        this.client.defaults.maxRedirects = 5;
        this.client.defaults.validateStatus = () => true;
        
        this.userAgent = options.userAgent || "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        
        this.client.defaults.headers.common = {
            "User-Agent": this.userAgent,
            "Accept-Language": "en-US,en;q=0.9",
            "Accept-Encoding": "gzip, deflate, br",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Cache-Control": "max-age=0",
            "Pragma": "no-cache"
        };
    }

    async get(url, params = {}, headers = {}) {
        try {
            const response = await this.client.get(url, {
                params,
                headers: { ...this.client.defaults.headers.common, ...headers }
            });
            return { body: response.data, status: response.status, headers: response.headers };
        } catch (error) {
            throw new Error(`GET ${url}: ${error.message}`);
        }
    }

    async post(url, data = {}, headers = {}) {
        try {
            const response = await this.client.post(url, data, {
                headers: { ...this.client.defaults.headers.common, ...headers }
            });
            return { body: response.data, status: response.status, headers: response.headers };
        } catch (error) {
            throw new Error(`POST ${url}: ${error.message}`);
        }
    }

    async postFormData(url, formData, headers = {}) {
        try {
            const response = await this.client.post(url, formData, {
                headers: { ...this.client.defaults.headers.common, ...formData.getHeaders(), ...headers }
            });
            return { body: response.data, status: response.status, headers: response.headers };
        } catch (error) {
            throw new Error(`FORM POST ${url}: ${error.message}`);
        }
    }

    createFormData() {
        return new FormData();
    }

    getCookies() {
        try {
            return this.jar.getCookiesSync(new URL("https://www.facebook.com"));
        } catch {
            return [];
        }
    }

    getCookieString() {
        try {
            const cookies = this.jar.getCookiesSync(new URL("https://www.facebook.com"));
            return cookies.map(c => `${c.key}=${c.value}`).join("; ");
        } catch {
            return "";
        }
    }

    setCookies(cookies) {
        if (typeof cookies === "string") {
            cookies.split("; ").forEach(cookie => {
                try {
                    if (cookie.trim()) {
                        this.jar.setCookieSync(cookie, "https://www.facebook.com");
                    }
                } catch (e) {
                    // ignore
                }
            });
        } else if (Array.isArray(cookies)) {
            cookies.forEach(cookie => {
                try {
                    if (typeof cookie === "string" && cookie.trim()) {
                        this.jar.setCookieSync(cookie, "https://www.facebook.com");
                    } else if (cookie.key && cookie.value) {
                        this.jar.setCookieSync(`${cookie.key}=${cookie.value}`, "https://www.facebook.com");
                    }
                } catch (e) {
                    // ignore
                }
            });
        }
    }

    saveCookies(filepath) {
        try {
            const cookies = this.getCookies();
            fs.writeFileSync(filepath, JSON.stringify(cookies, null, 2));
            return true;
        } catch (error) {
            throw new Error(`Failed to save cookies: ${error.message}`);
        }
    }

    loadCookies(filepath) {
        try {
            if (!fs.existsSync(filepath)) {
                throw new Error("Cookie file not found");
            }
            const data = fs.readFileSync(filepath, "utf-8");
            const cookies = JSON.parse(data);
            this.setCookies(cookies);
            return true;
        } catch (error) {
            throw new Error(`Failed to load cookies: ${error.message}`);
        }
    }

    clearCookies() {
        this.jar = new CookieJar();
    }
}

module.exports = HTTPClient;
