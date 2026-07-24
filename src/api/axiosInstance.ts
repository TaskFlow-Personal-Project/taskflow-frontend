import axios from "axios";
import { useAuthStore } from "../stores/authStore";

export const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use((config) => {
    const accessToken = useAuthStore.getState().accessToken;
    const requestUrl = config.url ?? "";

    const isAuthRequest =
        requestUrl.includes("/api/auth/login") ||
        requestUrl.includes("/api/auth/signup") ||
        requestUrl.includes("/api/auth/reissue");

    if (!isAuthRequest && accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});