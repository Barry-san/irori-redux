import axios from "axios";

export const requests = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});
