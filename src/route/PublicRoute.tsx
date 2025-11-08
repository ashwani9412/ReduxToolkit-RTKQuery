// src/components/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';

const PublicRoute = () => {
  const ussername = localStorage.getItem("username");
  const password = localStorage.getItem("password");
  const isAuthenticated = ussername === "admin" && password === "admin123";

  // If authenticated, show the main layout (which renders the nested routes via Outlet)
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />;
};

export default PublicRoute;
