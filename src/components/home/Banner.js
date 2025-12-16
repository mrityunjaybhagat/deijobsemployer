import React, { useState, useEffect } from 'react';
import RegistrationFrom from '../from/RegistrationForm';
import LoginForm from '../from/LoginForm';
import VerifyForm from '../from/VerifyForm';
import ForgetPassword from '../from/ForgetPassword';
const BannerHome = () => {
  const [emailForVerify, setEmailForVerify] = useState("");
  const [passwordToSend, setPasswordToSend] = useState("");
  const [registerAs, setRegisterAs] = useState("");
  const [activeForm, setActiveForm] = useState("register");
  return (
    <>
  <section className="bg-primary-grad">
  <div className="container p-5">
    <div className="row">
      <div className="col-7 px-5 banner_main">
        <h1 className="header_title">
          Platform where companies and job seekers connect
        </h1>
        <div className="checkbox_row d-flex mt-5 fs-5 fw-light">
          <div className="chk_box">
            <div className="d-flex align-items-center">
              Attract the Best Talent
            </div>
            <div className="d-flex align-items-center">
              Hire Fast, Hire Right
            </div>
          </div>
          <div className=" chk_box">
            <div className="d-flex align-items-center">
              Find Relevant Profiles
            </div>
            <div className="d-flex align-items-center">
              Quick &amp; Easy to Use
            </div>
          </div>
        </div>
        <div className="pt-5 banner_subheading">
          <p className="mt-5 mb-0 fs-7 fw-light">
            Empowering Inclusive Hiring <br /> with a Powerful Recruitment
            Platform.
          </p>
          {/* <p className="fs-4 fw-medium">openhire</p> */}
        </div>
      </div>
      <div className="col-5 px-6 banner_form">
        <div className="banner-auth-forms">
            {activeForm === "register" && 
                <RegistrationFrom 
                      setActiveForm={setActiveForm} 
                      setEmailForVerify={setEmailForVerify}  
                      setPasswordToSend={setPasswordToSend} 
                      setRegisterAs={setRegisterAs}
                />}
            {activeForm === "login" && <LoginForm setActiveForm={setActiveForm} />}
            {activeForm === "forget" && <ForgetPassword setActiveForm={setActiveForm} />}
            {activeForm === "verify" && 
                <VerifyForm 
                    setActiveForm={setActiveForm}
                    email={emailForVerify}          // ✅ pass the email value
                    password={passwordToSend}       // ✅ pass the password value
                    registerAs={registerAs}      
                />}
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  );
};

export default BannerHome;