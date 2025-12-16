import React, { useEffect, useState } from "react";
import { postData } from "../../services/apiAxios";
import RegistrationFrom from "../from/RegistrationForm";
import LoginForm from "../from/LoginForm";
import ForgetPassword from "../from/ForgetPassword";
import VerifyForm from "../from/VerifyForm";
import { useNavigate } from "react-router-dom";
import useEmployerStats from "../../hooks/useEmployerStats";

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeForm, setActiveForm] = useState("register");
  const [showModal, setShowModal] = useState(false);
  const [emailForVerify, setEmailForVerify] = useState("");
  const [passwordToSend, setPasswordToSend] = useState("");
  const [registerAs, setRegisterAs] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const employeeId = localStorage.getItem("employeeId");
  const navigate = useNavigate();
  const { stats } = useEmployerStats();

  const isExpired = (date) =>
    date ? new Date(date) < new Date() : false;

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  // Fetch plans
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await postData("plans", {});
        setPlans(res.data || []); // safe fallback
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  // ================================
  // PLAN CLICK HANDLER
  // ================================
  const handlePlanClick = (plan) => {
    const planInfo = { name: plan.name, amount: plan.price };
    setSelectedPlan(planInfo);
    localStorage.setItem("selectedPlan", JSON.stringify(planInfo));

    if (employeeId) {
      // LOGGED IN
      if (plan.price > 0) {
        createOrder(plan.name, plan.price);
      } else {
        activateTrial(plan);
      }
      return;
    }

    // NOT LOGGED IN → open modal
    setShowModal(true);
    setActiveForm("register");
  };

  // ================================
  // ACTIVATE TRIAL
  // ================================
  const activateTrial = async (plan) => {
    try {
      const response = await postData("/activate-free-plan", {
        plan: plan.name,
        employeeId,
      });
      if (response.code === 200) {
        navigate("/agency-profile-create");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ================================
  // CREATE ORDER (PAID PLAN)
  // ================================
  const createOrder = async (planName, amount) => {
    try {
      if (!employeeId) {
        setShowModal(true);
        return;
      }

      const res = await postData("razorpay/order", {
        plan: planName,
        amount,
        employeeId,
      });

      const options = {
        key: res.key,
        amount: res.amount,
        currency: res.currency,
        name: "DeiJobs",
        description: `${planName} Plan Purchase`,
        order_id: res.order_id,

        handler: async (response) => {
          try {
            const verifyRes = await postData("razorpay/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan: planName,
              employeeId,
            });

            if (verifyRes.data.success) {
              window.dataLayer.push({
                event: "employer_payment_success",
                package: planName,
                amount,
              });

              alert("Payment Successful!");
              navigate("/dashboard");
            } else {
              alert("Payment Verification Failed");
            }
          } catch (err) {
            console.error(err);
            alert("Verification failed");
          }
        },

        theme: { color: "#3399cc" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error("Order creation failed", err);
    }
  };

  // ================================
  // UI RENDER
  // ================================
  if (loading) return <p>Loading plans...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <>
      <div className="row plansContainer">
        {plans.map((plan) => {
          const isCurrent = stats?.plan_id === plan.id;
          const expired = isCurrent && isExpired(stats?.expiry_date);

          return (
            <div className="col-md-3 mb-3 text-center" key={plan.id}>
              <div
                className={`card shadow h-100 border-3 ${
                  isCurrent
                    ? expired
                      ? "border-warning"
                      : "border-success"
                    : ""
                }`}
              >
                <div
                  className={`card-header text-white ${
                    isCurrent
                      ? expired
                        ? "bg-warning"
                        : "bg-success"
                      : "bg-primary"
                  }`}
                >
                  <h5 className="mb-0">
                    {plan.name}
                    {isCurrent &&
                      (expired ? (
                        <span className="badge bg-warning text-dark ms-2">
                          Expired
                        </span>
                      ) : (
                        <span className="badge bg-light text-success ms-2">
                          Current
                        </span>
                      ))}
                  </h5>
                </div>

                <div className="card-body">
                  <h3 className="card-title">₹ {plan.price}</h3>
                  <ul className="list-unstyled">
                    <li>Ideal For {plan.ideal_for}</li>
                    <li>{plan.searches} Searches</li>
                    <li>{plan.profile_views} Profile Views</li>
                    <li>{plan.job_postings} Job Postings</li>
                    <li>Validity: {plan.validity_days} days</li>
                  </ul>

                  {/* PLAN BUTTON */}
                  {isCurrent ? (
  expired ? (
    plan.price === 0 ? (
      // Free plan expired: Do NOT allow renew
      <>
        <span className="badge bg-dark text-warning mb-2 d-inline-block">
          Expired
        </span>
        <button className="btn btn-primary w-100" onClick={() => handlePlanClick(plan)}>
          Select Paid Plan
        </button>
      </>
    ) : (
      // Paid plan expired → allow renew
      <>
        <span className="badge bg-dark text-warning mb-2 d-inline-block">
          Expired
        </span>
        <button className="btn btn-warning w-100" onClick={() => handlePlanClick(plan)}>
          Renew 
        </button>
      </>
    )
  ) : (
    // ACTIVE CURRENT PLAN
    <>
      <button className="btn btn-secondary w-100" disabled>
        Active{" "}
        <span className="badge bg-light text-success ms-2">Current</span>
      </button>
    </>
  )
) : (
  // NOT CURRENT PLAN
  <button className="btn btn-primary w-100" onClick={() => handlePlanClick(plan)}>
    Select
  </button>
)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      <div className={`modal fade ${showModal ? "show d-block" : ""}`}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body p-0">
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowModal(false)}
                style={{ position: "absolute", right: "15px", top: "20px" }}
              ></button>

              {activeForm === "register" && (
                <RegistrationFrom
                  setActiveForm={setActiveForm}
                  setEmailForVerify={setEmailForVerify}
                  setPasswordToSend={setPasswordToSend}
                  //setRegisterAs={setRegisterAs}
                />
              )}

              {activeForm === "login" && (
                <LoginForm setActiveForm={setActiveForm} />
              )}

              {activeForm === "forget" && (
                <ForgetPassword setActiveForm={setActiveForm} />
              )}

              {activeForm === "verify" && (
                <VerifyForm
                  setActiveForm={setActiveForm}
                  email={emailForVerify}
                  password={passwordToSend}
                  registerAs={registerAs}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop fade show"></div>
      )}
    </>
  );
};
export default Plans;
