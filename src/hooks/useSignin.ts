import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { verifyCredentials } from "../api/auth.api";
import type { LoginFormData } from "../schemas/login.schema";

export const useSignin = () => {
  const navigate = useNavigate();

  const registeredUser = useAuthStore((state) => state.registeredUser);
  const setLogin = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: ({ email, password }: LoginFormData) =>
      verifyCredentials(email, password, registeredUser),

    onSuccess: () => {
      setLogin();
      navigate("/dashboard");
    },
    onError: (error: Error) => {
      console.error(error.message);
    },
  });
};
