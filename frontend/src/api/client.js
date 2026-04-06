import axios from "axios";
import { API_BASE } from "../config";

export const api = axios.create({
  baseURL: `${API_BASE}/api`,
});

export function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: token } : {};
}
