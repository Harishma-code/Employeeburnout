import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const registerUser = (data) => API.post("/register", data);
export const loginUser = (data) => API.post("/login", data);

export const submitAssessment = (data) =>
  API.post("/assess", data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  });

export const getStats = () =>
  API.get("/stats", {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  });
