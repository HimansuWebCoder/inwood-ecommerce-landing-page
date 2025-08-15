import { Navigate, Outlet } from "react-router";

const ProtectedPath = () => {
    
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  // If no logged-in user, redirect to sign-in
  return loggedInUser ? <Outlet /> : <Navigate to="/signin" />;

};

export default ProtectedPath;