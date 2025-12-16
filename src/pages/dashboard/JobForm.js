import React, { useState, useEffect } from "react";
import { postData ,updateData} from "../../services/apiAxios";
import Autocomplete from "../../components/from/Autocomplete";
import MultiSelect from "../../components/from/MultiSelect";

const JobForm = ({ mode = "add", jobData = null, onSubmit, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ---------- FORM DATA ----------
  const [formData, setFormData] = useState({
    employeeId: localStorage.getItem("employeeId"),
    jobTitle: "",
    jobRole: "",
    jobRoleLabel: "",  
    industry: "",
    location: "",
    city: "",
    jobDetails: "",
    keyResponsibilities: "",
    job_expiry:"",
    experience:"",
    salary: "",
    employement_type:"",
    skills: "",
    education:"",
    dniCategory: "",
    staus:"",
    vacancy:"",
    applied_job_link:"",
    is_active:1,
  });

  // ---------- AUTOCOMPLETE SELECT ----------
const handleSelect = (suggestion) => {
  setFormData(prev => ({
    ...prev,
    jobRole: suggestion.value,   // store ID, not label
    jobRoleLabel: suggestion.label,  
  }));
};

const handleSelectIndustry = (suggestion) => {
  setFormData(prev => ({
    ...prev,
    jobRole: suggestion.value,   // store ID, not label
    jobRoleLabel: suggestion.label,  
  }));
};
// const handleLocationSelect = (suggestion) => {
//   setFormData(prev => ({ ...prev, location: suggestion.label }));
// };
// const handleDegreeSelect = (suggestion) => {
//   setFormData(prev => ({ ...prev, degree: suggestion.label }));
// };
// const handleSelectIndustry = (suggestion) => {
//   setFormData(prev => ({ ...prev, industry: suggestion.label }));
// };
  // ---------- MULTI SELECT ----------
 const handleMultiSelectChange = (selectedOptions, fieldName) => {
    if (Array.isArray(selectedOptions)) {
      setFormData((prevData) => ({
        ...prevData,
        [fieldName]: selectedOptions.map((option) => option.value),
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [fieldName]: selectedOptions ? selectedOptions.value : "",
      }));
    }
  };

  // ---------- UNIVERSAL FIELD CHANGE ----------
    const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

// ---------- Add From FORM ----------
const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      employeeId: formData.employeeId,
      job_title: formData.jobTitle,
      jobRole: formData.jobRole,
      location: formData.location,
      job_details: formData.jobDetails,
      key_responsibilities: formData.keyResponsibilities,
      industry_id: formData.industryId,
      employement_type:formData.employement_type,
  city: Array.isArray(formData.city) ? formData.city : [],
  salary: Array.isArray(formData.salary) ? formData.salary : [],
  skills: Array.isArray(formData.skills) ? formData.skills : [],
  education: Array.isArray(formData.education) ? formData.education : [],
  experience: formData.experience.length > 0 
  ? formData.experience.join(",") 
  : "",
      dniCategory: formData.dniCategory,
      job_expiry:formData.job_expiry,
      status:formData.status,
      vacancy:formData.vacancy,
      applied_job_link:formData.applied_job_link,
    };

    try {
      let res;

      if (mode === "add") {
        res = await postData("jobs/add", payload);
      } else {
        res = await updateData(`/jobs/${jobData.id}`, payload);
      }

      if (res.success || res.message) {
        onSubmit();
        if (onClose) onClose();
      } else {
        setError(res.message || "Something went wrong");
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 10000); // 10 seconds

  };
// ---------- Load & Update DATA ----------
useEffect(() => {
  if (mode === "edit" && jobData) {
    setFormData(prev => ({
      ...prev,
      employeeId: localStorage.getItem("employeeId"),
      jobTitle: jobData.job_title || "",
      jobRole: jobData.job_role_id || "",
      jobRoleLabel: jobData.role_name || "",
      location: jobData.location || "",
      //city: jobData.city || "",
      jobDetails: jobData.job_details || "",
      keyResponsibilities: jobData.key_responsibilities || "",
      job_expiry: jobData.job_expiry || "",
      status: jobData.status || "",
      vacancy: jobData.vacancy || "",
      applied_job_link: jobData.applied_job_link || "",
      employement_type: jobData.employement_type || "",
      industry: jobData.industry || "",
      status:jobData.status,
      is_active:jobData.is_active,
      
     // city: jobData.city ? jobData.city.split(",").map(s => Number(s.trim()))  : [],
     // experience: jobData.experience ? jobData.experience.split(",").map(Number) : [],

      // city: jobData.city
      //   ? jobData.city.split(",").map(n => Number(n.trim()))
      //   : [],

      // experience: jobData.experience
      //   ? jobData.experience.split(",").map(n => Number(n.trim()))
      //   : [],

      // salary: jobData.salary
      //   ? jobData.salary.split(",").map(n => Number(n.trim()))
      //   : [],

      // education: jobData.education
      //   ? jobData.education.split(",").map(n => Number(n.trim()))
      //   : [],
      
      // dniCategory: jobData.preference_category 
      //   ? jobData.preference_category.split(",").map(s => Number(s.trim())) 
      //   : [],
      // skills: jobData.skill_required
      //   ? jobData.skill_required.split(",").map(s => Number(s.trim()))
      //   : [],
      // languages: jobData.languages
      //   ? jobData.languages.split(",").map(s => Number(s.trim()))
      //   : [],
      // hobbies: jobData.hobbies
      //   ? jobData.hobbies.split(",").map(s => Number(s.trim()))
      //   : [],
      city: Array.isArray(formData.city) ? formData.city : [],
      salary: Array.isArray(formData.salary) ? formData.salary : [],
      skills: Array.isArray(formData.skills) ? formData.skills : [],
      education: Array.isArray(formData.education) ? formData.education : [],
      experience: formData.experience.length > 0 
      ? formData.experience.join(",") 
      : "",
          }));
  }
}, [mode, jobData]);




  return (
    <div className="job-form-wrapper">
      <h5>{mode === "add" ? "Add New Job" : "Edit Job"}</h5>
      <form onSubmit={handleSubmit}>
        {/* JOB TITLE */}
        <div className="mb-3">
          <label>Job Title</label>
          <input
            type="text"
            className="form-control"
            id="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
          />
        </div>

        {/* JOB ROLE */}
        <div className="mb-3">
          <label>Job Role</label>
          <Autocomplete
            endpoint="job-roles"
            onSelect={handleSelect}
            placeholder="Search role"
            value={formData.jobRoleLabel}
          />
        </div>

        {/* LOCATION + CITY */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Job Location *</label>
            <select
              id="location"
              className="form-select"
              value={formData.location}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Remote">Remote</option>
              <option value="At Office">At Office</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label>City *</label>
              <MultiSelect
              endpoint="get-masters-details"
              tableName="cities"
              isMulti={true}
              value={formData.city}
              onChange={(selectedOptions) =>
                handleMultiSelectChange(selectedOptions, "city")
              }
            />
          </div>
        </div>

        {/* INDUSTRY */}
        <div className="row">
          <div className="col-md-6 mb-3">
            {/* <label>Industry</label>
            <Autocomplete
              endpoint="get-industries"
              onSelect={handleSelectIndustry}
              placeholder="Search industry"
              value={formData.industry}
            /> */}
            <label>Experience</label>
            <MultiSelect
              endpoint="get-masters-details"
              tableName="experienceranges"
              isMulti={true}
              value={formData.experience}
              onChange={(selectedOptions) =>
                handleMultiSelectChange(selectedOptions, "experience")
              }
            />
          </div>
          {/* SALARY */}
          <div className="col-md-6 mb-3">
            <label>Salary</label>
            {/* <input
              type="text"
              className="form-control"
              id="salary"
              value={formData.salary}
              onChange={handleChange}
            /> */}
            <MultiSelect
              endpoint="get-masters-details"
              tableName="salaryranges"
              isMulti={true}
              value={formData.salary}
              onChange={(selectedOptions) =>
                handleMultiSelectChange(selectedOptions, "salary")
              }
            />
          </div>
        </div>
        {/* DESCRIPTION */}
        <div className="mb-3">
          <label>Description</label>
          <textarea
            id="jobDetails"
            className="form-control"
            value={formData.jobDetails}
            onChange={handleChange}
          />
        </div>

        {/* RESPONSIBILITIES */}
        <div className="mb-3">
          <label>Key Responsibilities</label>
          <textarea
            id="keyResponsibilities"
            className="form-control"
            value={formData.keyResponsibilities}
            onChange={handleChange}
          />
        </div>

        {/* SKILLS */}
        <div className="form-row mb-3">
          <label htmlFor="skills" className="form-label">
            Skills*
          </label>
          <MultiSelect
            endpoint="get-masters-details"
            tableName="skills"
            isMulti={true}
            value={formData.skills}
            onChange={(selectedOptions) =>
              handleMultiSelectChange(selectedOptions, "skills")
            }
          />
        </div>

        {/* EDUCATION */}
        <div className="mb-3">
        <label>Degree</label>
          {/* <Autocomplete
            icon=""
            className='no-border'
            endpoint='get-degrees'
            onSelect={handleDegreeSelect}  // When a job role is selected, update state
            value={formData.degree}
            placeholder="Serach Degree or Type"
        /> */}
        <MultiSelect
            endpoint="get-masters-details"
            tableName="degrees"
            isMulti={true}
            value={formData.education}
            className={`form-control`}
            onChange={(selectedOptions) =>
              handleMultiSelectChange(selectedOptions, "education")
            }
          />
        </div>
        
        {/* DNI CATEGORY */}
        <div className="mb-3">
          <label>Category Preference</label>
          <MultiSelect
            endpoint="get-masters-details"
            tableName="dei_categories"
            value={formData.dniCategory}
            className={`form-control`}
            onChange={(selectedOptions) =>
              handleMultiSelectChange(selectedOptions, "dniCategory")
            }
          />
        </div>
        <div className="mb-3">
          <label>Industry</label>
          <Autocomplete
              endpoint="get-industries"
              onSelect={handleSelect}
              placeholder="Search industry"
              value={formData.industry}
            />
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Employment Type</label>
            <MultiSelect
              endpoint="get-masters-details"
              tableName="work_modes"
              value={formData.employement_type || ""}
              onChange={(selectedOptions) =>
                handleMultiSelectChange(selectedOptions, "employement_type")
              }
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>No Of Vacancy</label>
            <input
              type="number"
              className={`form-control`}
              id="vacancy"
              value={formData.vacancy}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="row">
            <div className="col-md-6 mb-3">
          <label>Status</label>
          <select
            className="form-select"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div className="col-md-6 mb-3">
           <label>Job Expiry</label>
          <input
              type="date"
              className={`form-control`}
              id="job_expiry"
              value={formData.job_expiry}
              onChange={handleChange}
            />
        </div>
        </div>
        <div className="mb-3">
           <label>Link To Apply</label>
          <input
              type="url"
              className={`form-control`}
              id="applied_job_link"
              value={formData.applied_job_link}
              onChange={handleChange}
            />
        </div>
        {error && <p className="text-danger">{error}</p>}
        <button className="btn btn-primary" disabled={loading} type="submit">
          {loading ? "Saving..." : mode === "add" ? "Post Job" : "Update Job"}
        </button>
      </form>
    </div>
  );
};

export default JobForm;
