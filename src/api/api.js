// import axios from "axios";

// const API = axios.create({
//   baseURL: process.env.REACT_APP_API_URL || "http://localhost:5500/api",
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 10000, // 10 second timeout
// });

// // Add request interceptor for debugging
// API.interceptors.request.use(
//   (config) => {
//     console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
//     return config;
//   },
//   (error) => {
//     console.error('API Request Error:', error);
//     return Promise.reject(error);
//   }
// );

// // Add response interceptor for error handling
// API.interceptors.response.use(
//   (response) => {
//     console.log('API Response:', response.status, response.data);
//     return response;
//   },
//   (error) => {
//     console.error('API Error:', {
//       message: error.message,
//       response: error.response?.data,
//       status: error.response?.status
//     });
    
//     // Provide user-friendly error messages
//     if (error.code === 'ECONNABORTED') {
//       error.message = 'Request timeout. Please check your connection.';
//     } else if (error.code === 'ERR_NETWORK') {
//       error.message = 'Network error. Please check if the backend server is running on port 5500.';
//     } else if (error.response?.status === 500) {
//       error.message = error.response?.data?.error || 'Server error. Please try again later.';
//     }
    
//     return Promise.reject(error);
//   }
// );

// export const getTasks = () => API.get("/tasks");
// export const createTask = (data) => API.post("/tasks", data);
// export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
// export const deleteTask = (id) => API.delete(`/tasks/${id}`);



import axios from "axios";

const API = axios.create({
  // baseURL: process.env.REACT_APP_API_URL || "http://localhost:5500/api",
  baseURL: process.env.REACT_APP_API_URL || "https://task-management-b-1.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

/* =========================
   CREATE TASK (FIXED)
   ========================= */
export const createTask = async (taskData) => {
  const { assigned_to, ...rest } = taskData;

  // UUID validation
  const isValidUUID =
    typeof assigned_to === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      assigned_to
    );

  // Only include assigned_to if it's a valid UUID
  const payload = isValidUUID
    ? { ...rest, assigned_to }
    : { ...rest };

  return API.post("/tasks", payload);
};

/* =========================
   OTHER API METHODS
   ========================= */
export const getTasks = () => API.get("/tasks");

export const updateTask = (id, data) =>
  API.put(`/tasks/${id}`, data);

export const deleteTask = (id) =>
  API.delete(`/tasks/${id}`);

/* =========================
   REQUEST INTERCEPTOR
   ========================= */
API.interceptors.request.use(
  (config) => {
    console.log(
      "API Request:",
      config.method?.toUpperCase(),
      config.url,
      config.data
    );
    return config;
  },
  (error) => {
    console.error("API Request Error:", error);
    return Promise.reject(error);
  }
);

/* =========================
   RESPONSE INTERCEPTOR
   ========================= */
API.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.status, response.data);
    return response;
  },
  (error) => {
    console.error("API Error:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });

    // Friendly error messages
    if (error.code === "ECONNABORTED") {
      error.message =
        "Request timeout. Please check your connection.";
    } else if (error.code === "ERR_NETWORK") {
      error.message =
        "Network error. Please check if the backend server is running on port 5500.";
    } else if (error.response?.status === 500) {
      error.message =
        error.response?.data?.error ||
        "Server error. Please try again later.";
    }

    return Promise.reject(error);
  }
);

export default API;
