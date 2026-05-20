import axios from "axios";
import type { SignupFormData } from "../schemas/signup.schema";
import type { LoginFormData } from "../schemas/login.schema";

const API_URL = "http://localhost:3000";
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const signupRequest = async (data: SignupFormData) => {
  const { confirmPassword, ...payload } = data;

  const response = await axios.post(`${API_URL}/auth/signup`, payload);
  return response.data;
};

export const loginRequest = async (credentials: LoginFormData) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const logoutRequest = async () => {
  await api.post(`/auth/logout`);
};
