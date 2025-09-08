import axios from "axios";
import { hc } from "hono/client";
import { AppType } from "server/src";

export const client = hc<AppType>("http://localhost:3000/");
export const requests = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});
