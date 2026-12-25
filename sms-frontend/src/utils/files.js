import api from "../api/axios";

export const fileUrl = (path) => (path ? api.defaults.baseURL.replace(/\/api\/?$/, "") + path : "");
