import axios from "axios";

/** Shared client for same-origin Next.js API requests. */
export const apiClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Cache-Control": "no-store",
  },
});
