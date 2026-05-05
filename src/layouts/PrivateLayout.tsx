import { Navigate, Outlet } from "react-router-dom";
import Menu from "../components/Menu";
import NavBar from "../components/NavBar";
import { useAuthStore } from "../store/authStore";

export default function PrivateLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return (
    <div className="private-layout h-full relative">
      <div className="area-navbar sticky top-0">
        <NavBar />
      </div>
      <div className="area-menu sticky top-16 self-start h-[calc(100vh-64px)]">
        <Menu />
      </div>
      <main className="area-main h-full">
        <Outlet />
      </main>
    </div>
  );
}
