import axios from "axios";

const API_URL = "https://mern-intern-1-4fw7.onrender.com/api/students";

export const getStudents = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addStudent = async (student) => {
  const response = await axios.post(API_URL, student);
  return response.data;
};

export const updateStudent = async (id, student) => {
  const response = await axios.put(`${API_URL}/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const registerStudent = async (student) => {
  const response = await axios.post(`${API_URL}/register`, student);
  alert(response.data.message);
};
export const loginStudent=async (student)=>{
  const response = await axios.post(`${API_URL}/login`, student, {
    withCredentials: true,
  });
  return response.data;
};
export const getProfile = async () => {
  const response = await axios.get(`${API_URL}/profile`, {
    withCredentials: true,
  });
  return response.data;
}
const AI_URL = 'https://mern-intern-1-4fw7.onrender.com/api/ai';

export const askAI = async (question) => {
    const response = await axios.post(`${AI_URL}/ask`, { question }, { withCredentials: true });
    return response.data;
};

