import React, { useState, useEffect } from "react";
import Sidebar from "../../components/includes/Sidebar";
const DashboardTemplate = ({ children }) => {
  const [error, setError] = useState("");
  return (
    <section className="main_container" style={{ padding: "0px" }}>
      <div className="container py-5 dash_layout">
        <Sidebar />
        <main className="">
          {children}
        </main>
      </div>
    </section>
  );
};

export default DashboardTemplate;
