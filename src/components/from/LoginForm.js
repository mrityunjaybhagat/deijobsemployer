import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitForm } from "../../services/formSubmit";
const LoginForm = ({ setActiveForm }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [apiMessage, setApiMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
  useEffect(() => {
    const employeeId = localStorage.getItem("employeeId");
    const userId = localStorage.getItem("employeeId");
    if (employeeId) {
      navigate("/dashboard"); // auto-redirect if already logged in
    }
  }, [navigate]);
    const handleLogin = async (e) => {
    e.preventDefault();
    // 3️⃣ Email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setApiMessage("Please enter a valid email address.");
      return;
    }
    // 4️⃣ Password required
    if (!password) {
      setApiMessage("Password is required.");
      return;
    }
    setLoading(true);
    setApiMessage("");

    const formData = { email, password };
    submitForm(
      "/employer-login",
      formData,
       (res) => {
        setLoading(false);
        if (res.code === 200) {
        setApiMessage(res.message);
          localStorage.setItem("userId", res.employeeId);
          localStorage.setItem("employeeId", res.employeeId);
          localStorage.setItem("name", res.name);
          localStorage.setItem("registeredAs", res.registered_as);
          navigate("/dashboard"); // redirects to dashboard
          console.log(res.employeeId);
        }
       },
       (err) => {
      setLoading(false);
      if (err?.response?.data?.message) {
        setApiMessage(err.response.data.message);
      } else {
        setApiMessage("Something went wrong! Please try again.");
      }
    }
    );
  };
  return(
          <div
            id="login_form"
            className="bg-white text-black p-3 form_div"
          >
            <h5>Login</h5>
            <form className="mt-4">
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Adress
                </label>
                <input
                  type="email"
                  className="form-control fs-8"
                  id="login_email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Business Email"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control fs-8"
                  id="login_password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="">
                <a
                  href="#"
                  id="forget_link"
                  className="txt-primary float-end"
                  onClick={(e) => { e.preventDefault(); setActiveForm("forget"); }}
                >
                  Forgot Password?
                </a>
              </div>
              <div>
                <button
                  className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3 "
                  id="employer_login"
                  onClick={handleLogin}
                >
                  {loading ? "Loading..." : "Login"}
                </button>
              </div>
            </form>
            <div>
              <p className="fw-medium mb-4">
                New user?
                <a
                  href="#"
                  className="float-end fw-bold txt-primary"
                  id="register_link"
                  onClick={(e) => { e.preventDefault(); setActiveForm("register"); }}
                >
                  Create Account
                </a>
              </p>
            </div>
          </div>
  )};
export default LoginForm;
