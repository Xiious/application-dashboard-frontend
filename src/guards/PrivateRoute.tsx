import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function PrivateRoute() {
  const isConnected = useAuthStore((state) => state.isConnected);
  return isConnected ? <Outlet /> : <Navigate to="/login" replace />;
}
