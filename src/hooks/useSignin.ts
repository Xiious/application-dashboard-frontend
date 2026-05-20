import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";
import { loginRequest } from "../api/auth.api";
import type { LoginFormData } from "../schemas/login.schema";

export const useSignin = () => {
  const loginSuccess = useAuthStore((state) => state.loginSuccess);

  return useMutation({
    mutationFn: (credentials: LoginFormData) => loginRequest(credentials),

    onSuccess: (data) => {
      console.log(useAuthStore.getState());
      loginSuccess(data.user, data.access_token);
    },
    onError: (error) => {
      console.error("Erreur de connexion :", error.message);
    },
  });
};
