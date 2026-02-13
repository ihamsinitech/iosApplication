import axios from "axios";

const api = axios.create({
  baseURL: "http://YOUR_SERVER_IP:8080/api",
  timeout: 10000,
});

export default api;
