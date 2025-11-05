import axios, { AxiosError } from "axios";

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

// ---------------------------------------------
// GET CSRF TOKEN ON APP START
// ---------------------------------------------
let csrfToken: string | null = null;

const fetchCSRFToken = async () => {
    try {
        const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/accounts/csrf/`,
        { withCredentials: true }
        );
        csrfToken = data?.data?.csrfToken;
    } catch (err) {
        console.error("Failed to fetch CSRF token:", err);
    }
    };

    // Fetch token immediately when app loads
    fetchCSRFToken();

    // ---------------------------------------------
    // REQUEST INTERCEPTOR
    // ---------------------------------------------
    axiosInstance.interceptors.request.use(
    (config) => {
        // Add Authorization token if available
        if (typeof window !== "undefined") {
        const token = localStorage.getItem("accessToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        }

        // Add CSRF token for unsafe methods
        const method = config.method?.toUpperCase();
        if (["POST", "PUT", "PATCH", "DELETE"].includes(method || "")) {
        if (csrfToken) {
            config.headers["X-CSRFToken"] = csrfToken;
        }
        }

        return config;
    },
    (error) => Promise.reject(error)
    );

    // ---------------------------------------------
    // RESPONSE INTERCEPTOR
    // ---------------------------------------------
    axiosInstance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // Handle expired access token
        if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
            const refreshToken = localStorage.getItem("refreshToken");
            if (!refreshToken) throw new Error("No refresh token available");

            const { data } = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/accounts/token/refresh/`,
            { refresh: refreshToken },
            { withCredentials: true }
            );

            // Store new access token
            localStorage.setItem("accessToken", data.data.access);

            // Retry the original request
            originalRequest.headers.Authorization = `Bearer ${data.data.access}`;
            return axiosInstance(originalRequest);
        } catch (refreshError) {
            console.error("Token refresh failed:", refreshError);
            if (typeof window !== "undefined") {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            window.location.href = "/login";
            }
        }
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
