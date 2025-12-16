import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove only login-related data
    localStorage.removeItem("userId");
    localStorage.removeItem("employeeId");
    localStorage.removeItem("name");
    localStorage.removeItem("registeredAs");

    // Optionally clear everything
    // localStorage.clear();

    // Small delay for UX
    setTimeout(() => {
      navigate("/login"); // redirect to login page
    }, 1000);
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "20%" }}>
      <h2>Logging out...</h2>
      <p>Please wait while we safely log you out.</p>
    </div>
  );
};

export default Logout;
