
import axios from "axios";

// =====================================================
// AXIOS API INSTANCE
// =====================================================

const API = axios.create({
    baseURL: "https://glow-beauty-backend.vercel.app",

    headers: {
        "Content-Type": "application/json",
    },

    timeout: 15000,
});

// =====================================================
// REQUEST INTERCEPTOR
// JWT TOKEN AUTOMATICALLY ATTACH
// =====================================================

API.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        config.headers = config.headers || {};

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log(
            "API Request:",
            config.method?.toUpperCase(),
            config.url
        );

        console.log(
            "Token:",
            token ? "Present" : "Not Found"
        );

        return config;
    },

    (error) => {
        console.error("API Request Error:", error);
        return Promise.reject(error);
    }
);

// =====================================================
// RESPONSE INTERCEPTOR
// =====================================================

API.interceptors.response.use(
    (response) => {

        console.log(
            "API Response:",
            response.status,
            response.config?.url
        );

        return response;
    },

    (error) => {

        const status = error.response?.status;
        const data = error.response?.data;

        console.error(
            "API Error:",
            status,
            data
        );

        // =================================================
        // 401 = TOKEN INVALID / EXPIRED
        // =================================================

        if (status === 401) {

            console.warn("⚠️ Authentication failed.");

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            const currentPath =
                window.location.pathname;

            if (
                currentPath !== "/login" &&
                currentPath !== "/register"
            ) {
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    }
);

// =====================================================
// EXPORT
// =====================================================

export default API;

