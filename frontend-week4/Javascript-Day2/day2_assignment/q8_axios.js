import axios from 'axios';

class ApiService {
    constructor(base_url) {
        this.token = null;
        this.client = axios.create({
            baseURL: base_url,
            timeout: 3000,
            headers: { "Content-Type": "application/json" }
        });
        this.setupInterceptors();
    }

    setAuthToken(token) {
        this.token = token;
    }

    setupInterceptors() {
        this.client.interceptors.request.use((config) => {
            if (this.token) {
                config.headers.Authorization = `Bearer ${this.token}`; 
            }
            return config;
        });

        this.client.interceptors.response.use(
            (response) => ({ data: response.data, status: response.status }),
            async (err) => {
                const { config, response } = err;

                config.retryCount = config.retryCount || 0;
                if (response && response.status >= 500 && config.retryCount < 3) {
                    config.retryCount++;                                
                    console.log("Retrying request due to server error...");
                    await new Promise(res => setTimeout(res, 2 ** config.retryCount * 100)); 
                    return this.client(config);                         
                }

                let message = "An unexpected error occurred";

                if (response) {
                    const status = response.status;
                    if (status === 401) {
                        console.warn("Unauthorized");
                        message = "Unauthorized access";
                    } else if (status === 404) {
                        message = "Resource not found";
                    } else if (status >= 500) {
                        message = "Internal server error";
                    }
                    throw { message, status, originalError: err };      
                }

                throw { message: err.message, status: null, originalError: err };
            }
        );
    }                                                                  

    async get(url, params = {}) {
        return await this.client.get(url, { params });
    }

    async post(url, data) {
        return await this.client.post(url, data);
    }

    async put(url, data) {
        return await this.client.put(url, data);
    }

    async delete(url) {
        return await this.client.delete(url);
    }
}

const api = new ApiService("https://jsonplaceholder.typicode.com");
api.setAuthToken("my-jwt-token-123");

try {
    const posts   = await api.get("/posts", { _limit: 5 });
    console.log("GET posts:",   posts);   

    const newPost = await api.post("/posts", { title: "Hello", body: "World", userId: 1 });
    console.log("POST post:",   newPost);

    const updated = await api.put("/posts/1", { title: "Updated" });
    console.log("PUT post:",    updated);

    const deleted = await api.delete("/posts/1");
    console.log("DELETE post:", deleted); // { data: {}, status: 200 }

} catch (err) {
    console.error("Failed:", err.message); // throws { message, status, originalError }
}