import axios from "axios";
import type { SignupFormData } from "../schemas/signup.schema";
import type { LoginFormData } from "../schemas/login.schema";
import { API_URL } from "./axiosInstance";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const signupRequest = async (data: SignupFormData) => {
  const { confirmPassword, ...payload } = data;

  const response = await api.post("/auth/signup", payload);
  return response.data;
};

export const loginRequest = async (credentials: LoginFormData) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const logoutRequest = async () => {
  await api.post(`/auth/logout`);
};

export const refreshTokenRequest = async () => {
  const response = await api.get("/auth/refresh", {
    withCredentials: true,
  });
  return response.data;
};
