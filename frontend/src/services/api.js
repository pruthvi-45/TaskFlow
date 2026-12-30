import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach JWT token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("taskflow_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle expired or invalid JWT tokens
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || "";

    const isLoginOrRegisterRequest =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register");

    if (status === 401 && !isLoginOrRegisterRequest) {
      const token = localStorage.getItem("taskflow_token");

      if (token) {
        localStorage.removeItem("taskflow_token");

        window.dispatchEvent(
          new Event("taskflow:unauthorized")
        );
      }
    }

    return Promise.reject(error);
  }
);

// Authentication APIs
export const registerUser = (userData) =>
  API.post("/auth/register", userData);

export const loginUser = (userData) =>
  API.post("/auth/login", userData);

export const getCurrentUser = () =>
  API.get("/auth/me");

// Task APIs
export const getTasks = () =>
  API.get("/tasks");

export const createTask = (taskData) =>
  API.post("/tasks", taskData);

export const updateTask = (id, taskData) =>
  API.put(`/tasks/${id}`, taskData);

export const deleteTask = (id) =>
  API.delete(`/tasks/${id}`);

export const getTaskStats = () =>
  API.get("/tasks/stats");

export default API;