import axios from "axios";
import { BASE_URL, TOKEN_CYBERSOFT } from "../constants/appConstants";

const http = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
});

http.interceptors.request.use((req) => {
  const accessToken = localStorage.getItem("accessToken");
  if (accessToken) {
    req.headers.set("Authorization", accessToken);
  }
  if (TOKEN_CYBERSOFT) {
    req.headers.set("tokenCybersoft", TOKEN_CYBERSOFT);
  }
  return req;
});

http.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response) {
      const { status } = err.response;
      console.error(`API Error [${status}]:`, err.response.data || err.message);
    } else if (err.request) {
      console.error("Server không phản hồi:", err.message);
    } else {
      console.error("Lỗi cấu hình request:", err.message);
    }
    return Promise.reject(err);
  },
);

export default http;
