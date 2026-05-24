import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { jwtDecode } from "jwt-decode";
import { refreshTokenRequest } from "../api/auth.api";
import { useEffect, useState } from "react";

interface MyTokenPayload {
  exp: number;
}

export default function PrivateRoute() {
  const isConnected = useAuthStore((state) => state.isConnected);
  const accessToken = useAuthStore((state) => state.accessToken);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const logout = useAuthStore((state) => state.logout);
  const [isChecking, setIsChecking] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const verifyTokens = async () => {
      if (!accessToken || !isConnected) {
        logout();
        setIsChecking(false);
        return;
      }
      try {
        const decodedAccessToken = jwtDecode<MyTokenPayload>(accessToken);
        const currentTimeInSeconds = Date.now() / 1000;
        switch (true) {
          case decodedAccessToken.exp < currentTimeInSeconds:
            const response = await refreshTokenRequest();
            setAccessToken(response.access_token);
            setIsChecking(false);
            return;
          default:
            setIsChecking(false);
            return;
        }
      } catch (error) {
        console.error(error);
        logout();
        setIsChecking(false);
        return;
      }
    };
    verifyTokens();
  }, [[location.pathname]]);

  if (isChecking) {
    return <div>Vérification de l'accès...</div>;
  }

  if (isConnected) {
    return <Outlet />;
  }

  return <Navigate to="/login" replace />;
}
