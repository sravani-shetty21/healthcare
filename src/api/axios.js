// import axios from "axios";

// const BASE_URL = "http://127.0.0.1:8000/api/";

// export const registerUser = (data) => {
//   return axios.post(`${BASE_URL}register/`, data);
// };

// export const loginUser = (data) => {
//   return axios.post(`${BASE_URL}login/`, data);
// };



// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/",
// });


// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("access");

//   // ❌ Skip auth for login & register
//   if (
//     token &&
//     !config.url.includes("login") &&
//     !config.url.includes("register")
//   ) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default api;

import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");

  if (
    token &&
    !config.url.includes("login") &&
    !config.url.includes("register")
  ) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;