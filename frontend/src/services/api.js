import axios from "axios";
import { getToken, removeToken } from "../utils/token";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://127.0.0.1:8000",

    timeout: 30000,

    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor

api.interceptors.request.use(
    (config) => {
        const token = getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor

api.interceptors.response.use(
    (response) => {
        return response;
    },

    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || "";

        const isPublicAuthRequest =
            requestUrl === "/api/auth/login" ||
            requestUrl === "/api/auth/register";

        if (
            status === 401 &&
            !isPublicAuthRequest &&
            getToken()
        ) {
            removeToken();

            window.dispatchEvent(
                new Event("mindpulse:unauthorized")
            );
        }

        return Promise.reject(error);
    }
);

export default api;