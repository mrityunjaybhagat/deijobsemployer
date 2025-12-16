import React, { useState, useEffect, useCallback } from "react";
import DashboardTemplate from "./dashboard_template";
import { postData } from "../../services/apiAxios";
import JobForm from "./JobForm";
import ShareMenu from "../../components/ui/ShareMenu";
import { BriefcaseBusiness, MapPin, UserPlus2, Users } from "lucide-react";
import useEmployerStats from "../../hooks/useEmployerStats";
import Autocomplete from "../../components/from/Autocomplete";
import MultiSelect from "../../components/from/MultiSelect";

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeJob, setActiveJob] = useState(null);
  const [totalApplicants, setTotalApplicants] = useState(0);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("jobs");
  const [formMode, setFormMode] = useState("add");
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  const { stats } = useEmployerStats();
  const employeeId = localStorage.getItem("employeeId");
  // FILTER STATE
  const [filters, setFilters] = useState({
    jobTitle: "",
    role: "",
    industry: "",
    minExp: "",
    maxExp: "",
    salaryRange: "",
    location: "",
    experience: [],
  });

  // Fetch jobs with optional filters
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        userId: employeeId,
        ...filters, // send filter values to backend
      };
      const res = await postData("employer-posted-jobs", payload);
      setJobs(res.data || []);
      setActiveIndex(0);

      if (res.data && res.data.length > 0) {
        handleSelectJob(res.data[0], 0);
      } else {
        setActiveJob(null);
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [employeeId, filters]);

  useEffect(() => {
    fetchJobs();
  }, []);

  // Fetch job details
  const handleSelectJob = useCallback(
    async (job, index) => {
      setActiveIndex(index);
      setDetailLoading(true);
      try {
        const res = await postData("get-job-details", {
          userId: employeeId,
          jobId: job.job_id,
        });
        setActiveJob(res.jobDetails);
        setTotalApplicants(res.totalApplicants);
      } catch (err) {
        console.error(err);
      } finally {
        setDetailLoading(false);
      }
    },
    [employeeId]
  );

  // FILTER FORM HANDLERS
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectAutocomplete = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleMultiSelectChange = (selectedOptions, fieldName) => {
    if (Array.isArray(selectedOptions)) {
      setFilters((prev) => ({
        ...prev,
        [fieldName]: selectedOptions.map((opt) => opt.value),
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [fieldName]: selectedOptions?.value || "",
      }));
    }
  };
  const handleToggle = async (jobId, isChecked) => {
    const status = isChecked ? 1 : 0;

    // OPTIMISTIC UPDATE → instant UI change
    setActiveJob((prev) =>
      prev && prev.job_id === jobId ? { ...prev, is_active: status } : prev
    );
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId || j.job_id === jobId ? { ...j, is_active: status } : j
      )
    );

    try {
      await postData("active-deactive-job", {
        jobId,
        is_active: status,
      });
    } catch (error) {
      console.error("Status update failed", error);
    }
  };

  return (
    <DashboardTemplate>
      <div className="row mb-5">
        {/* LEFT: Job List */}
        <div className="col-4 job_list_box">
          <div className="row mb-2">
            <div className="col-md-6">
              {stats &&
              (stats.jobs_allowed === null ||
                stats.jobs_allowed === "Unlimited" ||
                stats.jobs_posted < stats.jobs_allowed) ? (
                <button
                  className="btn btn-primary w-100 px-0"
                  //onClick={() => setActiveTab("show_jobform")}
                  onClick={() => {
                    setFormMode("add");
                    setActiveTab("show_jobform");
                  }}
                >
                  Add Job
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-primary w-100 px-0"
                    onClick={() => setActiveTab("show_plans")}
                  >
                    Renew Plan
                  </button>
                </>
              )}
            </div>
            <div className="col-md-6">
              <button
                className="btn btn-primary w-100 px-0"
                onClick={() => setActiveTab("show_filter")}
              >
                Filter Jobs
              </button>
            </div>
          </div>

          {loading ? (
            <p>Loading jobs...</p>
          ) : jobs.length === 0 ? (
            <p className="text-muted">No jobs posted.</p>
          ) : (
            <ul className="list-unstyled job_list_li">
              {jobs.map((job, index) => (
                <li
                  key={job.id}
                  className={`job_post ${
                    index === activeIndex ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveTab("jobs");
                    handleSelectJob(job, index);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <p className="fs-8 mb-1">{job.job_title}</p>
                  <p className="fs-10 text-body-secondary mb-0">
                    {job.employement_type || "-"} • {job.city || "-"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RIGHT: Job Details or Filter Form */}
        <div className="col-8 big_card job_details_box job_desc_view">
          {activeTab === "jobs" &&
            (detailLoading ? (
              <p>Loading job details...</p>
            ) : activeJob ? (
              <>
                <div className="card_ big_card_">
                  <div className="job_top card-head_">
                    <div className="d-flex justify-content-between mb-3">
                      <h4 className="">{activeJob.job_title}</h4>
                      <ShareMenu
                        title={`🚀 ${activeJob.job_title}\n${activeJob.city_name}\nApply here:`}
                      />
                      <div className="ms-3 form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          style={{ cursor: "pointer" }}
                          role="switch"
                          id={`switch-${activeJob.job_id}`}
                          checked={activeJob.is_active == 1}
                          onChange={(e) =>
                            handleToggle(activeJob.job_id, e.target.checked)
                          }
                        />
                      </div>
                    </div>
                    <ul className="d-flex flex-wrap w-50 job_top_txt">
                      <li>
                        <BriefcaseBusiness size="15" />
                        <span>
                          {activeJob.minimum_exp} - {activeJob.maximum_exp}{" "}
                          Years
                        </span>
                      </li>
                      <li>
                        <Users size="15" />
                        <span>{activeJob.dei_categories}</span>
                      </li>
                      <li>
                        <MapPin size="15" />
                        <span>
                          {" "}
                          {activeJob.location === "Remote"
                            ? activeJob.location
                            : activeJob.city_names}
                        </span>
                      </li>
                      <li>
                        <UserPlus2 size="15" />
                        <span>{activeJob.vacancy || 0}</span>
                      </li>
                    </ul>

                    <div className="d-flex justify-content-between mb-4 w-100">
                      <p className="pt-3 fw-light">
                        <span className="fw-normal">Posted on </span>
                        <span id="posted">{activeJob.posted_on}</span>
                        <span className="fw-normal"> • Expiring on </span>
                        <span id="expiring">{activeJob.expiry_on}</span>
                        <br />
                        <span className="fw-normal">Applicants </span>
                        <span id="total_applicants">
                          {activeJob.totalApplicants || totalApplicants}
                        </span>
                      </p>
                      {/* <button className="btn me-2 p-2 px-4 btn-trans btn-primary" type="button" id="edit_job_post">
    Edit
  </button> */}
                      <div className="d-flex justify-content-end align-items-center mb-4">
                        <button
                          className="btn me-2 p-2 px-4 btn-trans btn-primary"
                          onClick={() => {
                            setFormMode("edit"); // Part 3
                            setFormData(activeJob); // send job data
                            setActiveTab("show_jobform"); // Part 2
                          }}
                        >
                          Edit Job
                        </button>
                      </div>
                    </div>
                  </div>
                  <ul className="nav nav-tabs mb-4" id="myTab" role="tablist">
                    <li aria-selected="true">
                      <a
                        data-bs-toggle="tab"
                        role="tab"
                        href="#menu1"
                        className=" active"
                        id="jd_tab"
                        aria-selected="true"
                      >
                        Job Description
                      </a>
                    </li>
                    <li className=" " aria-selected="false">
                      <a
                        data-bs-toggle="tab"
                        role="tab"
                        href="#menu2"
                        className="applicant_list"
                        id="ap_tab"
                        aria-selected="false"
                        tabIndex={-1}
                        data-jobid={81858}
                      >
                        Applicants{" "}
                        <span id="total_app">
                          ({activeJob.totalApplicants || totalApplicants})
                        </span>
                      </a>
                    </li>
                    <span id="applicant_list"></span>
                  </ul>

                  <div className="job_body py-4">
                    <div className="tab-content">
                      <div
                        className="tab-pane fade show active"
                        id="menu1"
                        role="tabpanel"
                      >
                        <p className="fw-semibold fs-8 mb-2">
                          <strong>About this job</strong>
                        </p>
                        <p className="">{activeJob.job_details}</p>
                        <p className="fw-semibold fs-8 mb-2">
                          Key Responsibilities
                        </p>
                        <p>{activeJob.key_responsibilities}</p>
                        <br />
                        <p>
                          <strong className="fw-semibold fs-8 mb-2">
                            Role:{" "}
                          </strong>{" "}
                          <span className="fw-normal fs-9 text-body-secondary">
                            {activeJob.role_name}
                          </span>
                        </p>
                        <p>
                          <strong>Industry Type : </strong>{" "}
                          <span className="fw-normal fs-9 text-body-secondary">
                            {activeJob.industry_name}
                          </span>
                        </p>
                        <p>
                          <strong>Department : </strong>{" "}
                          <span className="fw-normal fs-9 text-body-secondary">
                            {activeJob.category_name}
                          </span>
                        </p>
                        <p>
                          <strong>Employment Type:</strong>{" "}
                          <span className="fw-normal fs-9 text-body-secondary">
                            {activeJob.work_modes}
                          </span>
                        </p>
                        <p>
                          <strong>Experience: </strong>{" "}
                          <span className="fw-normal fs-9 text-body-secondary">
                            {activeJob.experience_ranges
                              ? activeJob.experience_ranges
                              : `${activeJob.minimum_exp} - ${activeJob.maximum_exp}`}{" "}
                            years
                          </span>
                        </p>
                        <p>
                          <strong>Education</strong>{" "}
                          <span className="fw-normal fs-9 text-body-secondary">
                            {activeJob.degree_names}
                          </span>
                        </p>
                        <p>
                          <strong>Salary Range: </strong>{" "}
                          {activeJob.salary_range}
                        </p>
                        <p>
                          <strong>Key skill: </strong>
                        </p>
                        <p>
                          {activeJob.skill_names &&
                            activeJob.skill_names
                              .split(",")
                              .map((skill, index) => (
                                <span
                                  key={index}
                                  style={{
                                    display: "inline-block",
                                    marginRight: "8px",
                                    marginBottom: "8px",
                                    borderRadius: "15px",
                                    color: "#474D6A",
                                    padding: "0px 9px",
                                    border: "1px solid #E7E7F1",
                                  }}
                                >
                                  {skill.trim()}
                                </span>
                              ))}
                        </p>
                      </div>
                      <div className="tab-pane fade" id="menu2" role="tabpanel">
                        <h5>Applicants List</h5>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="job_details_wrapper"></div>
              </>
            ) : (
              <p className="text-center mt-5 text-muted">
                Select a job to view details
              </p>
            ))}

          {activeTab === "show_jobform" && (
            <JobForm mode={formMode} jobData={formData} onSubmit={fetchJobs} />
          )}

          {/* INLINE FILTER FORM */}
          {activeTab === "show_filter" && (
            <div className="filter-form">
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

              <div className="mb-3">
                <label className="form-label">Role</label>
                {/* <Autocomplete endpoint="job-roles" value={filters.role} onSelect={(v) => handleSelectAutocomplete("role", v.label)} onChange={(value) => setFormData(prev => ({ ...prev, jobRole: value || "" }))}  placeholder="Search Role or Type" /> */}
                <Autocomplete
                  icon=""
                  className="no-border"
                  endpoint="job-roles"
                  onSelect={(suggestion) =>
                    setFormData((prev) => ({
                      ...prev,
                      jobRole: suggestion.label || "",
                    }))
                  }
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, jobRole: value || "" }))
                  }
                  placeholder="Search Role or Type"
                  value={formData?.jobRole || ""}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Industry</label>
                <Autocomplete
                  endpoint="get-industries"
                  value={filters.industry}
                  onSelect={(v) =>
                    handleSelectAutocomplete("industry", v.label)
                  }
                  placeholder="Search Industry"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Experience</label>
                <MultiSelect
                  endpoint="experienceranges"
                  value={filters.experience}
                  onChange={(v) => handleMultiSelectChange(v, "experience")}
                  placeholder="Select experience"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Salary Range</label>
                <MultiSelect
                  endpoint="get-masters-details"
                  tableName="salaryranges"
                  isMulti={true}
                  value={filters.salaryRange}
                  onChange={(selectedOptions) =>
                    handleMultiSelectChange(selectedOptions, "salaryRange")
                  }
                />
              </div>

              <button
                className="btn btn-block  text-white py-2 px-5  my-3"
                onClick={fetchJobs}
              >
                Apply Filter
              </button>
            </div>
          )}

          {activeTab === "show_plans" && <>Show Plan</>}
        </div>
      </div>

      {error && <p className="text-danger">{error}</p>}
    </DashboardTemplate>
  );
};

export default JobsPage;
