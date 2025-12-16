import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DashboardTemplate from "./dashboard_template";
import { postData } from "../../services/apiAxios";
import { Eye, Mail, Phone, MessageCircle } from "lucide-react";
import MultiSelect from "../../components/from/MultiSelect";

const SearchPage = () => {
  const employeeId = localStorage.getItem("employeeId");
  const navigate = useNavigate();

  // --- State ---
  const [keyword, setKeyword] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    // city: [],
    // experience: [],
    // salary: [],
    city: "",
    experience: "",
    salary: "",
    dniCategory: "",
  });
  const [locationValue, setLocationValue] = useState("");
  const [results, setResults] = useState([]);
  const [loadingResults, setLoadingResults] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const [errorResults, setErrorResults] = useState("");

  const [recent, setRecent] = useState([]);
  const [saved, setSaved] = useState([]);
  const [loadingRecent, setLoadingRecent] = useState(true);
  const [loadingSaved, setLoadingSaved] = useState(true);
  const [errorRecent, setErrorRecent] = useState("");
  const [errorSaved, setErrorSaved] = useState("");

  const [suggestions, setSuggestions] = useState([]);
  const suggestionRef = useRef(null);

  // --- Fetch recent & saved searches ---
  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const res = await postData("recent-search", { employeeId });
        setRecent(res.data || []);
      } catch (err) {
        setErrorRecent(err.message || "Failed to load recent searches");
      } finally {
        setLoadingRecent(false);
      }
    };

    const fetchSaved = async () => {
      try {
        const res = await postData("get-saved-search-list", { employeeId });
        setSaved(res.data || []);
      } catch (err) {
        setErrorSaved(err.message || "Failed to load saved searches");
      } finally {
        setLoadingSaved(false);
      }
    };

    fetchRecent();
    fetchSaved();
  }, [employeeId]);

  // --- MultiSelect change handler ---
  const handleMultiSelectChange = (selectedOptions, fieldName) => {
    if (Array.isArray(selectedOptions)) {
      setFilters((prev) => ({
        ...prev,
        [fieldName]: selectedOptions.map((opt) => opt.value),
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [fieldName]: selectedOptions ? selectedOptions.value : "",
      }));
    }
  };

  // --- Universal field change handler ---
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // --- Suggestions ---
  useEffect(() => {
    if (!keyword.trim()) {
      setSuggestions([]);
      return;
    }
    const delay = setTimeout(async () => {
      try {
        const res = await postData("get-suggestions", {
          search: keyword,
          employeeId,
        });
        setSuggestions(res.data || []);
      } catch (e) {
        setSuggestions([]);
      }
    }, 300);
    return () => clearTimeout(delay);
  }, [keyword, employeeId]);

  // --- Fetch candidates ---
  const fetchResults = async (
    searchKeyword = keyword,
    filterValues = filters
  ) => {
    setLoadingResults(true);
    setNoResults(false);
    setErrorResults("");

    try {
      const payload = {
        employeeId,
        search: searchKeyword,
        filter: {
          location: locationValue || "",
          //city: Array.isArray(filterValues.city) ? filterValues.city.join(",") : "",
          //experience: Array.isArray(filterValues.experience) ? filterValues.experience.join(",") : "",
          //salary: Array.isArray(filterValues.salary) ? filterValues.salary.join(",") : "",
          //dniCategory: Array.isArray(filterValues.dniCategory) ? filterValues.dniCategory.join(",") : "",
          city: filters.city || "",
          experience: filters.experience || "",
          salary: filters.salary || "",
          dniCategory: filters.dniCategory || "",
        },
      };

      const res = await postData("get-filtered-candidate-list", payload);
      const data = res.data || [];

      setResults(data);
      setNoResults(data.length === 0);
    } catch (err) {
      setErrorResults(err.message || "Something went wrong");
    } finally {
      setLoadingResults(false);
    }
  };

  // --- Search handlers ---
  const handleSearch = () => {
    if (!keyword.trim()) return;
    fetchResults();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // --- Recent / Saved clicks ---
  const handleRecentClick = (item) => {
    let parsed = {};
    try {
      parsed = item.filter_data ? JSON.parse(item.filter_data) : {};
    } catch (e) {
      parsed = {};
    }

    const newFilters = {
      location: parsed.location || "",
      city: parsed.city ? parsed.city.split(",") : [],
      experience: parsed.experience ? parsed.experience.split(",") : [],
      salary: parsed.salary ? parsed.salary.split(",") : [],
      dniCategory: parsed.category ? parsed.category.split(",") : [],
    };

    setFilters(newFilters);
    setLocationValue(parsed.location || "");
    setKeyword(item.search_keyword || "");
    fetchResults(item.search_keyword, newFilters);
  };

  const handleSavedClick = (item) => handleRecentClick(item);

  const calculateAge = (dob) => {
    if (!dob || dob === "0000-00-00") return null;

    const birthday = new Date(dob);
    if (isNaN(birthday)) return null;

    const diff = Date.now() - birthday.getTime();
    const ageDate = new Date(diff);

    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  return (
    <DashboardTemplate>
      <h1>Search Candidates</h1>
      <div className="row">
        {/* --- Filters Left --- */}
        <div className="big_card col-4 position-relative">
          <h6 className="mb-3 text-body-secondary">Filters</h6>
          <form action="javascript:void(0)">
            <div className="accordion mb-5" id="search_filter_accordian">
              {/* Location */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseLocation"
                  >
                    Location
                  </button>
                </h2>
                <div
                  id="collapseLocation"
                  className="accordion-collapse collapse"
                >
                  <div className="accordion-body">
                    <select
                      className="form-select fs-8"
                      value={locationValue}
                      onChange={(e) => setLocationValue(e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="remote">Remote</option>
                      <option value="office">At Office</option>
                    </select>

                    <MultiSelect
                      endpoint="get-masters-details"
                      tableName="cities"
                      isMulti
                      isDisabled={locationValue === "remote"}
                      value={filters.city}
                      onChange={(selectedOptions) =>
                        handleMultiSelectChange(selectedOptions, "city")
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseExperience"
                  >
                    Experience
                  </button>
                </h2>
                <div
                  id="collapseExperience"
                  className="accordion-collapse collapse"
                >
                  <div className="accordion-body">
                    <MultiSelect
                      endpoint="get-masters-details"
                      tableName="experienceranges"
                      isMulti
                      value={filters.experience}
                      onChange={(selectedOptions) =>
                        handleMultiSelectChange(selectedOptions, "experience")
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Salary */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseSalary"
                  >
                    Salary
                  </button>
                </h2>
                <div
                  id="collapseSalary"
                  className="accordion-collapse collapse"
                >
                  <div className="accordion-body">
                    <MultiSelect
                      endpoint="get-masters-details"
                      tableName="salaryranges"
                      isMulti
                      value={filters.salary}
                      onChange={(selectedOptions) =>
                        handleMultiSelectChange(selectedOptions, "salary")
                      }
                    />
                  </div>
                </div>
              </div>

              {/* D&I Category */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseDI"
                  >
                    D&amp;I Category
                  </button>
                </h2>
                <div id="collapseDI" className="accordion-collapse collapse">
                  <div className="accordion-body">
                    <MultiSelect
                      endpoint="get-masters-details"
                      tableName="dei_categories"
                      value={filters.dniCategory}
                      onChange={(selectedOptions) =>
                        handleMultiSelectChange(selectedOptions, "dniCategory")
                      }
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="fltr_btns">
              <a
                href="javascript:void(0)"
                className="text-body-secondary"
                onClick={() =>
                  setFilters({
                    location: "",
                    city: [],
                    experience: [],
                    salary: [],
                    dniCategory: [],
                  })
                }
              >
                Clear
              </a>
              <a
                href="javascript:void(0)"
                className="txt-primary float-end"
                onClick={handleSearch}
              >
                Apply
              </a>
            </div>
          </form>
        </div>

        {/* --- Results Right --- */}
        <div className="col-8 px-5">
          <div className="main_search_box d-flex justify-content-between align-items-center">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-search"
                viewBox="0 0 16 16"
              >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"></path>
              </svg>
            </div>

            <div className="flex-grow-1">
              <input
                type="text"
                className="w-100 ui-autocomplete-input"
                placeholder="Enter Skills / Designations / Companies"
                autoComplete="off"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => setTimeout(() => setSuggestions([]), 100)}
              />
              <div ref={suggestionRef} style={{ position: "relative" }}>
                {suggestions.length > 0 && (
                  <ul className="suggestion-box">
                    {suggestions.map((s, i) => (
                      <li
                        key={i}
                        onClick={() => {
                          setKeyword(s);
                          setSuggestions([]);
                        }}
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div>
              <button
                className="btn btn-block w-100 text-white"
                type="button"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </div>

          {/* --- Candidate Results --- */}
          <div className="row mt-5 big_card position-relative">
            {loadingResults && <div className="p-4">Loading candidates...</div>}
            {errorResults && (
              <div className="p-4 text-danger">{errorResults}</div>
            )}
            {noResults && !loadingResults && (
              <div className="text-center p-4 w-100">
                <h5 className="text-muted">No candidates found</h5>
              </div>
            )}
            {!noResults && !loadingResults && results.length > 0 && (
              <ul className="list-unstyled applicants_list w-100">
                {results.map((c) => (
                  <li className="d-flex p-2" key={c.candidate_id}>
                    <div className="me-3">
                      <img
                        src={
                          c.photo
                            ? c.photo
                            : "https://deijobs.in/uploads/profile/user_default.png"
                        }
                        className="img_icn"
                        alt={c.name}
                      />
                    </div>
                    <div className="w-100-50">
                      <div className="d-flex justify-content-between align-items-center">
                        <h4 className="txt-primary user_name fs-5 mb-0">
                          {c.name}{" "}
                          <span>
                            ({c.gender || "NA"},{" "}
                            {calculateAge(c.dob) !== null
                              ? `${calculateAge(c.dob)} Years`
                              : "N/A"}
                            )
                          </span>
                        </h4>
                        <div className="fs-7 d-flex align-items-center gap-2">
                          <a
                            href={`candidate-profile/${c.candidate_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Eye size={18} />
                          </a>
                          <a href={`mailto:${c.email}`}>
                            <Mail size={18} />
                          </a>
                          <a href={`tel:${c.mobile}`}>
                            <Phone size={18} />
                          </a>
                          <a href={`https://wa.me/${c.mobile}`}>
                            <MessageCircle size={18} />
                          </a>
                        </div>
                      </div>
                      <div className="user_name">
                        <span>{c.designation}</span>
                      </div>

                      <div className="mt-2">
                        <span className="me-4">
                          <i className="bi bi-briefcase-fill" />{" "}
                          {c.experience || 0} Year(s)
                        </span>
                        <span className="me-4">
                          <i className="bi bi-wallet-fill" /> {c.salary || "-"}
                        </span>
                        <span className="me-4">
                          <i className="bi bi-geo-alt-fill" />{" "}
                          {c.location || "-"}
                        </span>
                        <span>
                          <i className="bi bi-people-fill" />{" "}
                          {c.dni_category || "-"}
                        </span>
                      </div>
                      <div className="row mt-3">
                        <div className="col-3 label">Current</div>
                        <div className="col-9 label-val">
                          {c.currentJob
                            ? `${c.currentJob.role_name} - ${c.currentJob.company_name}`
                            : "No Current Job"}
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-3 label">Previous</div>
                        <div className="col-9 label-val">
                          {c.previousJob
                            ? `${c.previousJob.role_name} - ${c.previousJob.company_name}`
                            : "No Previous Job"}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3 label">Education</div>
                        {/* <div className="col-9 label-val">{c.education || "null"}</div> */}
                        <div className="col-9 label-val">
                          {c.studentEducation?.length
                            ? c.studentEducation.map((edu) => (
                                <div key={edu.id} className="mb-1">
                                  <strong>{edu.degree}</strong>
                                  <div>{edu.university?.trim()}</div>
                                  {edu.passing_year && (
                                    <div>Year: {edu.passing_year}</div>
                                  )}
                                </div>
                              ))
                            : "null"}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3 label">Pref. Location</div>
                        <div className="col-9 label-val skills_pills">
                          {c.preferred_location ? (
                            c.preferred_location
                              .split(",")
                              .map((loc, idx) => (
                                <span key={idx}>{loc.trim()}</span>
                              ))
                          ) : (
                            <span>N/A</span>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3 label">Skills</div>
                        <div className="col-9 label-val skills_pills">
                          {c.skills ? (
                            (() => {
                              const skillArray = c.skills
                                .split(",")
                                .map((s) => s.trim())
                                .filter((s) => s.length > 0);

                              return (
                                <>
                                  {skillArray.slice(0, 10).map((s, idx) => (
                                    <span key={idx}>{s}</span>
                                  ))}
                                  {skillArray.length > 10 && (
                                    <span>+{skillArray.length - 10} More</span>
                                  )}
                                </>
                              );
                            })()
                          ) : (
                            <span>null</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* --- Recent & Saved --- */}
          <div className="mt-5 row">
            <div className="col-6">
              <p className="f-8 text-body-secondary">Recent Searches</p>
              <div className="big_card" style={{ height: "100%" }}>
                <ul className="list-unstyled mb-0">
                  {loadingRecent && <li>Loading...</li>}
                  {errorRecent && (
                    <li className="text-danger">{errorRecent}</li>
                  )}
                  {!loadingRecent && recent.length === 0 && (
                    <li>No recent searches</li>
                  )}
                  {!loadingRecent &&
                    recent.map((r, i) => (
                      <li
                        key={i}
                        style={{ cursor: "pointer" }}
                        onClick={() => handleRecentClick(r)}
                      >
                        {r.search_keyword}
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="col-6">
              <p className="f-8 text-body-secondary">Saved Searches</p>
              <div className="big_card" style={{ height: "100%" }}>
                <ul className="list-unstyled mb-0">
                  {loadingSaved && <li>Loading...</li>}
                  {errorSaved && <li className="text-danger">{errorSaved}</li>}
                  {!loadingSaved && saved.length === 0 && (
                    <li>No saved searches</li>
                  )}
                  {!loadingSaved &&
                    saved.map((s, i) => (
                      <li
                        key={i}
                        style={{ cursor: "pointer" }}
                        onClick={() => handleSavedClick(s)}
                      >
                        {s.search_keyword}
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardTemplate>
  );
};

export default SearchPage;
