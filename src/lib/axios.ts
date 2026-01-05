import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "",
  params: {
    client_id: process.env.NEXT_PUBLIC_UPSLASH_CLIENT_ID || "",
  },
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
