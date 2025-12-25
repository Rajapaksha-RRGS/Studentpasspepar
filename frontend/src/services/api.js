import axios from "axios";

const BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";
const client = axios.create({ baseURL: BASE });

function setAuthToken(token) {
  if (token)
    client.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete client.defaults.headers.common["Authorization"];
}

export default {
  setAuthToken,
  login: (credentials) => client.post("/api/auth/login", credentials),
  me: () => client.get("/api/auth/me"),
  getPaper: (id) => client.get(`/api/papers/${id}`),
  upload: (formData, onUploadProgress) =>
    client.post("/api/papers", formData, { onUploadProgress }),
  list: (params) => client.get("/api/papers", { params }),
};
