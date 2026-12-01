import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function LoginSuccessPage() {
  const navigate = useNavigate();
  const [isOriginVerified, setIsOriginVerified] = useState<boolean | null>(
    null,
  );

  const params = new URLSearchParams(window.location.search);
  const accessToken = params.get("token");
  const returnedState = params.get("state");

  useEffect(() => {
    const originalState = sessionStorage.getItem("oauth_state");

    if (!returnedState || returnedState !== originalState) {
      console.error("Origine de la requête non vérifiée !");
      setIsOriginVerified(false);
      navigate("/login?error=xsrf_exploit", { replace: true });
    } else {
      setIsOriginVerified(true);
    }
  }, [returnedState, navigate]);

  useQuery({
    queryKey: ["userProfile", accessToken],
    queryFn: async () => {
      try {
        const response = await axios.get("http://localhost:3000/user/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        sessionStorage.removeItem("oauth_state");
        if (accessToken) {
          useAuthStore.getState().loginSuccess(response.data, accessToken);
          navigate("/dashboard", { replace: true });
          return response.data;
        }
      } catch (error) {
        sessionStorage.removeItem("oauth_state");
        navigate("/login", { replace: true });
        throw error;
      }
    },
    enabled: !!accessToken && isOriginVerified === true,
    retry: false,
  });

  if (isOriginVerified === false) {
    return <p>Échec de la vérification de sécurité, redirection...</p>;
  }

  return <p>Connexion en cours, veuillez patienter...</p>;
}

export default LoginSuccessPage;
