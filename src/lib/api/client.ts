import axios from "axios";
import { toast } from "sonner";
import type { ApiError } from "./error.types";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = error?.response?.data as ApiError | undefined;
    if (apiError?.title) {
      toast.error(apiError.title);
    } else {
      toast.error("Network error. Please check your connection.");
    }
    return Promise.reject(error);
  }
);
