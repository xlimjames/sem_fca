const axios = require("axios");
const { CookieJar } = require("tough-cookie");
const { wrapper } = require("axios-cookiejar-support");
const FormData = require("form-data");

const client = axios.create();
wrapper(client);

class HTTPClient {
    constructor(options = {}) {
        this.jar = new CookieJar();
        this.client = client;
        this.client.defaults.jar = this.jar;
        this.client.defaults.withCredentials = true;
        this.client.defaults.timeout = options.timeout || 30000;
        this.client.defaults.headers.common["User-Agent"] = options.userAgent || "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
        this.client.defaults.headers.common["Accept-Language"] = "en-US,en;q=0.9";
    }

    async get(url, params = {}, headers = {}) {
        try {
            const response = await this.client.get(url, {
                params,
                headers: { ...this.client.defaults.headers.common, ...headers }
            });
            return { body: response.data, status: response.status };
        } catch (error) {
            throw new Error(`GET ${url}: ${error.message}`);
        }
    }

    async post(url, data = {}, headers = {}) {
        try {
            const response = await this.client.post(url, data, {
                headers: { ...this.client.defaults.headers.common, ...headers }
            });
            return { body: response.data, status: response.status };
        } catch (error) {
            throw new Error(`POST ${url}: ${error.message}`);
        }
    }

    async postFormData(url, formData, headers = {}) {
        try {
            const response = await this.client.post(url, formData, {
                headers: { ...this.client.defaults.headers.common, ...formData.getHeaders(), ...headers }
            });
            return { body: response.data, status: response.status };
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

    setCookies(cookies) {
        if (typeof cookies === "string") {
            cookies.split("; ").forEach(cookie => {
                try {
                    this.jar.setCookieSync(cookie, "https://www.facebook.com");
                } catch (e) {
                    // ignore cookie errors
                }
            });
        } else if (Array.isArray(cookies)) {
            cookies.forEach(cookie => {
                try {
                    if (typeof cookie === "string") {
                        this.jar.setCookieSync(cookie, "https://www.facebook.com");
                    } else if (cookie.key && cookie.value) {
                        this.jar.setCookieSync(`${cookie.key}=${cookie.value}`, "https://www.facebook.com");
                    }
                } catch (e) {
                    // ignore cookie errors
                }
            });
        }
    }
}

module.exports = HTTPClient;
