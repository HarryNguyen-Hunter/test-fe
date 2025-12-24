import type {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import axios, { AxiosError } from "axios";

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

const apiClient: AxiosInstance = axios.create({
  baseURL: "https://randomuser.me/api/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (import.meta.env.DEV) {
      console.log(
        `[API Request] ${config.method?.toUpperCase()} ${config.url}`,
        config.params || config.data
      );
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const { status } = error.response;

      switch (status) {
        case 401:
          console.error("Unauthorized access. Redirecting to login...");
          break;
        case 403:
          console.error("Access forbidden.");
          break;
        case 404:
          console.error("Resource not found.");
          break;
        case 500:
          console.error("Server error.");
          break;
        default:
          console.error(`API Error: ${status}`);
      }
    } else if (error.request) {
      console.error("No response received from API", error.request);
    } else {
      console.error("Error setting up request", error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
