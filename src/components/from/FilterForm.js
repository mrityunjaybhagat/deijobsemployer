import React, { useState } from "react";
import { postData } from "../../services/apiAxios";
import Autocomplete from "../../components/from/Autocomplete";
import MultiSelect from "../../components/from/MultiSelect";
const JobFilterForm = () => {
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [filters, setFilters] = useState({
    jobTitle: "",
    role: "",
    industry: "",
    minExp: "",
    maxExp: "",
    salaryRange: "",
    location: "",
  });
  const [formData, setFormData] = useState({
    //userId, // ✅ Added here so it's part of formData from the start,
    jobTitle: "",
    email: "",
    dniCategory: "",
    gender: "",
    jobRole: "",
    industry:"",
    experience: "",
    location: "",
    languages: "",
    hobbies: "",
    skills: "",
  });

  const [jobList, setJobList] = useState([]);
  const [totalRecord, setTotalRecord] = useState(0);

const handleSelect = (suggestion) => {
  setFormData(prev => ({ ...prev, jobRole: suggestion.label }));
}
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
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFilters({ ...filters, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      employeeId: localStorage.getItem("employeeId"), // or your token logic
      jobTitle: filters.jobTitle,
      role: filters.role,
      industry: filters.industry,
      minExp: filters.minExp,
      maxExp: filters.maxExp,
      salaryRange: filters.salaryRange,
      location: filters.location,
      offset: 0,
      limit: 20,
    };

    try {
      const response = await postData(
        "GetEmployeeFilteredJobList",
        payload
      );

      if (response.code === 200) {
        setJobList(response.jobList);
        setTotalRecord(response.totalRecord);
      } else {
        alert(response.message || "Something went wrong");
      }
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="jobTitle" className="form-label">
            Job Title
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="jobTitle"
            placeholder="Enter job title"
            value={filters.jobTitle}
            onChange={handleChange}
          />
        </div>

        {/* <div className="mb-3">
          <label htmlFor="role" className="form-label">
            Role
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="role"
            placeholder="Enter job role"
            value={filters.role}
            onChange={handleChange}
          />
        </div> */}
        <div className="form-row mb-3">
          <label htmlFor="jobRole" className="form-label">
            Role
          </label>
          <Autocomplete
            icon=""
            className="no-border"
            endpoint="job-roles"
            onSelect={handleSelect} // When a job role is selected, update state
            placeholder="Serach Role or Type"
            value={formData.jobRole}
          />
          {showErrors && errors.jobRole && (
            <div className="invalid-feedback d-block">
              {errors.jobRole}
            </div>
          )}
        </div>
        {/* <div className="mb-3">
          <label htmlFor="industry" className="form-label">
            Industry
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="industry"
            placeholder="Enter industry"
            value={filters.industry}
            onChange={handleChange}
          />
        </div> */}
        <div className="form-row mb-3">
          <label htmlFor="jobRole" className="form-label">
            Industry
          </label>
          <Autocomplete
            icon=""
            className="no-border"
            endpoint="sub_industry_expertises"
            onSelect={handleSelect} // When a job role is selected, update state
            placeholder="Serach Role or Type"
            value={formData.industry}
          />
          {showErrors && errors.industry && (
            <div className="invalid-feedback d-block">
              {errors.industry}
            </div>
          )}
        </div>

        {/* <div className="row mb-3">
          <div className="col-6">
            <label htmlFor="minExp" className="form-label">
              Minimum Experience
            </label>
            <input
              type="number"
              className="form-control fs-8"
              id="minExp"
              placeholder="Enter Minimum Experience"
              value={filters.minExp}
              onChange={handleChange}
            />
          </div>
          <div className="col-6">
            <label htmlFor="maxExp" className="form-label">
              Maximum Experience
            </label>
            <input
              type="number"
              className="form-control fs-8"
              id="maxExp"
              placeholder="Enter Maximum Experience"
              value={filters.maxExp}
              onChange={handleChange}
            />
          </div>
        </div> */}
        <div className="form-row mb-3">
          <label htmlFor="experience" className="form-label">
            Experience In Years*
          </label>
          <MultiSelect
            endpoint="experienceranges"
            tableName="experience"
            value={formData.experience}
            onChange={(selectedOptions) =>
              handleMultiSelectChange(selectedOptions, "experience")
            }
            placeholder="5"
          />
          {showErrors && errors.experience && (
            <div className="invalid-feedback d-block">
              {errors.experience}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="salaryRange" className="form-label">
            Salary
          </label>
          <select
            className="form-select fs-8"
            id="salaryRange"
            value={filters.salaryRange}
            onChange={handleChange}
          >
            <option value="">Select an option</option>
            <option value="0-20000">0-20k</option>
            <option value="20000-40000">20k-40k</option>
            <option value="40000-60000">40k-60k</option>
          </select>
        </div>

        <button className="btn btn-block  text-white py-2 px-5  my-3" type="submit">
          Apply Filter
        </button>
      </form>

      <hr />

      {/* <h5>Total Jobs: {totalRecord}</h5>
      <ul className="list-group">
        {jobList.map((job) => (
          <li key={job.id} className="list-group-item">
            <strong>{job.job_title}</strong> - {job.name} - {job.salary}
          </li>
        ))}
      </ul> */}
    </div>
  );
};

export default JobFilterForm;
