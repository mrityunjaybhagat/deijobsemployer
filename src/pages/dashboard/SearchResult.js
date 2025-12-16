import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import DashboardTemplate from "./dashboard_template";
import { postData } from "../../services/apiAxios";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const keyword = searchParams.get("keyword") || "";

  const employeeId = localStorage.getItem("employeeId");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


const payload = {
  employeeId: localStorage.getItem("employeeId"),
  search: searchParams.get("search") || "",
  filter: {
    location: searchParams.get("location") || "",
    minExp: searchParams.get("minExp") || "",
    maxExp: searchParams.get("maxExp") || "",
    category: searchParams.get("category") || ""
  }
};
  // fetch with query params (easily extendable for page/filter params)
//   const fetchResults = async (kw) => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await postData("get-filtered-candidate-list", {
//         employeeId,
//         keyword: kw,
//       });
//       setResults(res.data || []);
//     } catch (err) {
//       setError(err.message || "Failed to fetch candidates");
//     } finally {
//       setLoading(false);
//     }
//   };

useEffect(() => {
  const fetchResults = async () => {
    setLoading(true);

    try {
      const res = await postData("get-filtered-candidate-list", payload);
      setResults(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchResults();
}, [searchParams]);


  return (
    <DashboardTemplate>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Results for: <span className="text-primary">{keyword}</span></h2>
        <button className="btn btn-sm" onClick={() => navigate(-1)}>Back</button>
      </div>

      <div className="row">
        {/* Filters column (adjust as per your design) */}
        <div className="col-3 big_card p-3">
          <h5>Filters</h5>
          {/* Implement filter controls and update query params with navigate if needed */}
        </div>

        {/* Results */}
        <div className="col-9">
          {loading && <p>Loading candidates...</p>}
          {error && <p className="text-danger">{error}</p>}
          {!loading && results.length === 0 && <p>No candidates found for "{keyword}"</p>}

          {results.map((c, idx) => (
            <div key={idx} className="big_card p-3 mb-3">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 style={{ margin: 0 }}>{c.name || c.full_name || "Unknown"}</h5>
                  <p className="mb-1">{c.skills || c.skill_summary || "—"}</p>
                  <small className="text-secondary">{c.experience ? `${c.experience} yrs` : "Experience N/A"}</small>
                </div>
                <div className="text-right">
                  {/* Add actions like View Profile, Shortlist, Message */}
                  <button className="btn btn-sm">View</button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </DashboardTemplate>
  );
};

export default SearchResult;
