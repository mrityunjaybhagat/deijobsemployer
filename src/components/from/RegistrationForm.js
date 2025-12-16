import React, { useState } from "react";
import { submitForm } from "../../services/formSubmit";

const RegistrationForm = ({ setActiveForm , setEmailForVerify,setPasswordToSend}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registerAs, setRegisterAs] = useState("hr_agency");
  const [tncAccepted, setTncAccepted] = useState(false); // track checkbox
  const [apiMessage, setApiMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setApiMessage(""); 
    // ✅ Check if T&C is accepted
    if (!tncAccepted) {
      setApiMessage("You must accept the Terms and Conditions and Privacy Policy.");
      return;
    }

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

    const formData = {
      email,
      password,
      register_as: registerAs,
    };

    submitForm(
      "/send-otp-employer",
    formData,
    (res) => {
    setLoading(false);
      // 3️⃣ API success → OTP sent
      if (res.code === 200) {
        setApiMessage(res.message); // optional message like "OTP sent to your email"
        setEmailForVerify(email);
        setPasswordToSend(password); //set email address to pass in banner
        setRegisterAs(registerAs);
        setActiveForm("verify"); // show VerifyForm
      } else {
        setApiMessage(res.message); // API error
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
  return (
    <div className="bg-white text-black p-3 form_div">
      <h5>Create Account</h5>
      <form onSubmit={handleRegister} className="mt-4">
        <div className="mb-3">
          <label htmlFor="register_as" className="form-label">
            I want to register as*
          </label>
          <select
            id="register_as"
            className="form-select fs-8"
            value={registerAs}
            onChange={(e) => setRegisterAs(e.target.value)}
          >
            <option value="hr_agency">HR Agency</option>
            <option value="organization">Organization</option>
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            type="email"
            className="form-control fs-8"
            id="email"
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
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
        </div>

        {/* Terms & Conditions */}
        <div className="d-flex tnc_div mb-3">
          <input
            type="checkbox"
            className="me-3 fs-8"
            id="tnc"
            checked={tncAccepted}
            onChange={(e) => setTncAccepted(e.target.checked)}
          />
          <label htmlFor="tnc" className="form-label fw-light">
            I accept the{" "}
            <a
              href="terms-and-conditions.html"
              target="_blank"
              className="fw-medium txt-primary"
            >
              Terms and Conditions
            </a>{" "}
            and{" "}
            <a
              href="privacy-policy.html"
              target="_blank"
              className="fw-medium txt-primary"
            >
              Privacy Policy
            </a>
          </label>
        </div>
        {apiMessage && (
          <div className={`alert ${loading ? "alert-info" : "alert-danger"}`}>
            {apiMessage}
          </div>
        )}
        <button
          className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3"
          disabled={loading} // disable during submission
        >
          {loading ? "Creating Account..." : "Create Free Account"}
        </button>
      </form>

      <p className="fw-medium mb-4">
        Already a user?{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setActiveForm("login");
          }}
          className="float-end fw-bold txt-primary"
        >
          Login
        </a>
      </p>
    </div>
  );
};

export default RegistrationForm;
