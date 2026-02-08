import axios from "axios";

const API_URL = "http://localhost:5000/api/students";

export const registerStudent = (data) => {
  return axios.post(`${API_URL}/register`, data);
};
