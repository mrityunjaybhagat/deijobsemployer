import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { submitForm } from "../../services/formSubmit";

//const VerifyForm = ({ setActiveForm, email, password }) => {
const VerifyForm = ({ setActiveForm, email, password, registerAs }) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]); // 6 digits
  const inputsRef = useRef([]);
  const [timer, setTimer] = useState(10);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState("");

  const navigate = useNavigate();
  const plan = JSON.parse(localStorage.getItem("selectedPlan"));
  // Handle digit input
  const handleChange = (e, index) => {
    const val = e.target.value.replace(/\D/, ""); // allow only digits
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    // move to next input
    if (val && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };
  // Handle backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };
  // Countdown timer
  useEffect(() => {
    if (timer === 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]); // ✅ only timer dependency

  // Resend OTP
  const handleResend = () => {
    setTimer(10);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);
    setApiMessage("");
    const formData = { email };

    submitForm(
      "/send-otp-employer",
      formData,
      (res) => {
        if (res.code === 200) setApiMessage(res.message || "OTP sent!");
        else setApiMessage(res.message || "Failed to resend OTP");
      },
      (err) => {
        setApiMessage(err?.response?.data?.message || "Something went wrong!");
      }
    );
  };

  // Verify OTP
  const handleVerify = (e) => {
    e.preventDefault();
    const otpString = otp.join("");
    if (otpString.length < 6) {
      setApiMessage("Please enter the 6-digit OTP");
      return;
    }
    setLoading(true);
    setApiMessage("");
    submitForm(
      "/verify-otp-employer",
      { email, password, otp: otpString },
      (res) => {
        setLoading(false);
        setApiMessage(res.message || "Something went wrong");
        if (res.code === 200) {
          //console.log("OTP verified, proceed to next step");
          window.dataLayer.push({
            event: "employer_registration_success",
          });
          // You can redirect or switch form here
          localStorage.setItem("employeeId", res.employeeId);
          localStorage.getItem("login_token");
          const selectedPlan = JSON.parse(localStorage.getItem("selectedPlan"));
          const employeeId = localStorage.getItem("employeeId");
          if (employeeId) {
            if (selectedPlan) {
              // Employee registered AND plan already selected → go to profile create
              navigate("/agency-profile-create", { state: { registerAs } });
            } else {
              // Employee registered but plan not selected → go to choose plan
              navigate("/choose-plans", { state: { registerAs } });
            }
          }
        }
      },
      (err) => {
        setLoading(false);
        setApiMessage(err?.response?.data?.message || "Something went wrong!");
      }
    );
  };

  return (
    <div id="verify_form" className="bg-white text-black p-3 form_div">
      <h5>Verify your Email</h5>
      <form className="mt-4" onSubmit={handleVerify}>
        <div className="mb-3">
          <p className="fs-10 fw-light">Enter verification code sent on</p>

          <p>{plan?.name}</p>
        </div>

        <div className="mb-3 row">
          <div className="fs-8 w-80 col-8" id="entered_email">
            {email}
          </div>
          <div
            className="txt-primary fw-medium col-4 text-end opacity-75 cursor-pointer"
            id="change_email"
            onClick={() => setActiveForm("register")}
          >
            Change
          </div>
        </div>

        <div className="mb-3">
          <div className="otp_div row text-center mt-5">
            {otp.map((digit, i) => (
              <div className="col" key={i}>
                <input
                  type="text"
                  className="code-input"
                  maxLength={1}
                  value={digit}
                  ref={(el) => (inputsRef.current[i] = el)}
                  onChange={(e) => handleChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <p className="fs-8">
            Haven't received code?{" "}
            {!canResend ? (
              <span className="time_cntr">
                0:{timer < 10 ? `0${timer}` : timer}
              </span>
            ) : (
              <span
                className="resend_otp txt-primary fw-medium cursor-pointer"
                onClick={handleResend}
              >
                Resend
              </span>
            )}
          </p>
        </div>

        {apiMessage && (
          <div className={`alert ${loading ? "alert-info" : "alert-danger"}`}>
            {apiMessage}
          </div>
        )}

        <div className="mt-5">
          <button
            type="submit"
            className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3 opacity-75"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyForm;
