import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { postData } from "../../services/apiAxios";
import { useNavigate  } from "react-router-dom";
import Autocomplete from "../../components/from/Autocomplete";

const AgencyProfile = () => {
  const location = useLocation();
  const { registerAs } = location.state || {};
  const employeeId = localStorage.getItem("employeeId");
  const navigate = useNavigate();

  const plan = JSON.parse(localStorage.getItem("selectedPlan"));
  const [formData, setFormData] = useState({
    employeeId: employeeId,
    iam_a: "",
    fullName: "",
    mobile: "",
    designation: "",
    organization: "",
    officialEmail: "",
    landlineNo: "",
    hiringExp: "",
    industry: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectIndustry = (suggestion) => {
    setFormData(prev => ({
      ...prev,
      industry: suggestion.label,  // backend expects name
      industryId: suggestion.value // optional
    }));
  };

  // Validation rules
  const validate = () => {
    const newErrors = {};
    if (!formData.iam_a) newErrors.iam_a = "Please select who you are.";
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.mobile.match(/^[0-9]{10}$/))
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    if (!formData.designation.trim())
      newErrors.designation = "Designation is required.";
    if (!formData.organization.trim())
      newErrors.organization = "Organization name is required.";
    if (
      formData.officialEmail &&
      !formData.officialEmail.match(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      )
    )
      newErrors.officialEmail = "Enter a valid email address.";
    if (!formData.hiringExp.trim())
      newErrors.hiringExp = "Hiring experience is required.";
    if (!formData.industry.trim()) newErrors.industry = "Industry is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check if the form is valid (used for disabling Next button)
// const isFormValid = () => {
//   return Object.keys(errors).length === 0 &&
//     formData.fullName.trim() &&
//     formData.mobile.match(/^[0-9]{10}$/) &&
//     formData.designation.trim() &&
//     formData.organization.trim() &&
//     formData.hiringExp.trim() &&
//     formData.industry.trim();
// };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!validate()) {
      setLoading(false);
      return;
    }

    try {
      const response = await postData("create-employee-profile", formData);
      window.dataLayer.push({ event: "employer_profile_complete" });
      setMessage("✅ Profile created successfully!");
      setFormData({
        employeeId: employeeId,
        iam_a: "freelancer",
        fullName: "",
        mobile: "",
        designation: "",
        organization: "",
        officialEmail: "",
        landlineNo: "",
        hiringExp: "",
        industry: "",
      });
      setErrors({});
      navigate("/posted-jobs");
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage("❌ Failed to create profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-6 py-5">
            <h5 className="txt-primary">Profile Details</h5>
            <div className="profile_form_div p-4">
              <form onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="mb-3">
                  <label htmlFor="fullName" className="form-label">Full Name*</label>
                  <input
                    type="text"
                    id="fullName"
                    className={`form-control required fs-8 ${errors.fullName ? "error_alert" : ""}`}
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                  {errors.fullName && <p className="text-red-600 text-sm">{errors.fullName}</p>}
                </div>

                {/* I am a */}
                <div className="mb-3">
                  <label htmlFor="iam_a" className="form-label">I am a*</label>
                  <select
                    id="iam_a"
                    className={`form-select required fs-8 ${errors.iam_a ? "error_alert" : ""}`}
                    value={formData.iam_a}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="hr_agency">HR Agency</option>
                    <option value="organization">Organization</option>
                  </select>
                  {errors.iam_a && <p className="text-red-600 text-sm">{errors.iam_a}</p>}
                </div>

                {/* Designation */}
                <div className="mb-3">
                  <label htmlFor="designation" className="form-label">Designation*</label>
                  <input
                    type="text"
                    id="designation"
                    className={`form-control required fs-8 ${errors.designation ? "error_alert" : ""}`}
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="Enter your Designation"
                  />
                  {errors.designation && <p className="text-red-600 text-sm">{errors.designation}</p>}
                </div>

                {/* Organization */}
                <div className="mb-3">
                  <label htmlFor="organization" className="form-label">Organization*</label>
                  <input
                    type="text"
                    id="organization"
                    className={`form-control required fs-8 ${errors.organization ? "error_alert" : ""}`}
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="Enter your Company Name"
                  />
                  {errors.organization && <p className="text-red-600 text-sm">{errors.organization}</p>}
                </div>

                {/* Official Email */}
                <div className="mb-3">
                  <label htmlFor="officialEmail" className="form-label">Official Email</label>
                  <input
                    type="email"
                    id="officialEmail"
                    className={`form-control fs-8 ${errors.officialEmail ? "error_alert" : ""}`}
                    value={formData.officialEmail}
                    onChange={handleChange}
                    placeholder="Enter your Official Email"
                  />
                  {errors.officialEmail && <p className="text-red-600 text-sm">{errors.officialEmail}</p>}
                </div>

                {/* Mobile */}
                <div className="mb-3">
                  <label htmlFor="mobile" className="form-label">Mobile Number*</label>
                  <input
                    type="text"
                    id="mobile"
                    className={`form-control required fs-8 ${errors.mobile ? "error_alert" : ""}`}
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter contact details"
                  />
                  {errors.mobile && <p className="text-red-600 text-sm">{errors.mobile}</p>}
                </div>

                {/* Hiring Experience */}
                <div className="mb-3">
                  <label htmlFor="hiringExp" className="form-label">Total Experience in Hiring*</label>
                  <input
                    type="text"
                    id="hiringExp"
                    className={`form-control required fs-8 ${errors.hiringExp ? "error_alert" : ""}`}
                    value={formData.hiringExp}
                    onChange={handleChange}
                    placeholder="Enter experience in years"
                  />
                  {errors.hiringExp && <p className="text-red-600 text-sm">{errors.hiringExp}</p>}
                </div>

                {/* Industry */}
                <div className="mb-3">
                  <label htmlFor="industry" className="form-label">Industry*</label>
                  <Autocomplete
                    endpoint="get-industries"
                    onSelect={handleSelectIndustry}
                    placeholder="Search industry"
                    value={formData.industry}
                  />
                  {errors.industry && <p className="text-red-600 text-sm">{errors.industry}</p>}
                </div>

                {/* Landline */}
                <div className="mb-3">
                  <label htmlFor="landlineNo" className="form-label">Landline No (optional)</label>
                  <input
                    type="text"
                    id="landlineNo"
                    className="form-control fs-8"
                    value={formData.landlineNo}
                    onChange={handleChange}
                    placeholder="Enter Landline Number"
                  />
                </div>

                {/* Conditional fields */}
                {registerAs === "hr_agency" && (
                  <div className="mb-3">
                    <label htmlFor="landlineNo">Landline No (optional)</label>
                    <input type="text" id="landlineNo" className="form-control" />
                  </div>
                )}
                {registerAs === "organization" && (
                  <div className="mb-3">
                    <label htmlFor="officialEmail">Official Email*</label>
                    <input type="email" id="officialEmail" className="form-control" />
                  </div>
                )}

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3"
                    //disabled={loading || !isFormValid()}
                  >
                    {loading ? "Saving..." : "Next"}
                  </button>
                </div>

                {/* Message */}
                {message && <div className="alert alert-info mt-2">{message}</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencyProfile;
