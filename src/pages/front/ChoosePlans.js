import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate  } from "react-router-dom";
import Plans from "../../components/ui/Plans";

const ChoosePlans = () => {
  //const [registerAs, setRegisterAs] = useState(""); // or receive via props
   const location = useLocation();  // <-- get the current route's location object
  const { registerAs } = location.state || {}; // <-- now you can destructure
  //const employeeId = localStorage.getItem("employeeId") || "04a206a706632171812eec874fb3556af667eb415e445eb0ad347e190dec47b6";
  const employeeId = localStorage.getItem("employeeId"); // retrieved from login
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-10 py-5">
                <Plans/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChoosePlans;
