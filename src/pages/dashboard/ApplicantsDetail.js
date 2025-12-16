import React, { useState, useEffect } from 'react';
import DashboardTemplate from './dashboard_template';
import { postData } from "../../services/apiAxios";
import icons from '../../assets/icons';
const ApplicantsDetail = () => {
    const [jobdata, setJobdata] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        const fetchJobdata = async () => {
          try {
            //const employeeId = '04a206a706632171812eec874fb3556af667eb415e445eb0ad347e190dec47b6';
            const employeeId = localStorage.getItem("employeeId");
            const res = await postData("employer-posted-jobs", { userId: employeeId });
            setJobdata(res.data); // ✅ use res.data which is the array
          } catch (err) {
            setError(err.message || "Something went wrong");
          } finally {
            setLoading(false);
          }
        };
    
        fetchJobdata();
      }, []);
  return (
    <>
      <DashboardTemplate>
        <>
  <a href="applicants.html" className="">
    &lt; Back to applicants
  </a>
  <div className="d-flex justify-content-between align-items-center my-4">
    <div>
      <h5 className="fw-semibold" id="role_name">
        Front End Developer
      </h5>
    </div>
    {/* <div className="d-flex">
					    <input type="text" placeholder="Seacrch" className="form-control me-4">
					    <div><a href="#" id="toggle_filters"><i className="bi bi-sliders2 text-body-secondary fs-3"></i></a></div>
				    </div> */}
  </div>
  <div className="row mb-5 dashboard_kpi">
    <div className="col-3">
      <div className="card_box app_status_filter" data-color="#0D9488">
        <p>Accepted</p>
        <img src={icons['accepted.png']} alt="" />
        <h5 data-status_name="Accepted" id="accepted_count" />
      </div>
    </div>
    <div className="col-3">
      <div className="card_box app_status_filter" data-color="#EA580C">
        <p>On Hold</p>
        <img src={icons['on_hold.png']} alt="" />
        <h5 data-status_name="On Hold" id="hold_count" />
      </div>
    </div>
    <div className="col-3">
      <div className="card_box app_status_filter" data-color="#4F46E5">
        <p>In Process</p>
        <img src={icons['in_process.png']} alt="" />
        <h5 data-status_name="In Process" id="inprocess_count" />
      </div>
    </div>
    <div className="col-3">
      <div className="card_box app_status_filter" data-color="#65A30D">
        <p>Shortlisted</p>
        <img src={icons['shortlisted.png']} alt="" />
        <h5 data-status_name="Shortlisted" id="shortlisted_count" />
      </div>
    </div>
  </div>
  <div className="row mb-5">
    <div className="col-12">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="fw-bold fs-8 mb-0">
            Total Applicants (<span id="total_applicant">100</span>)
          </p>
        </div>
        <div className="d-flex">
          <input
            type="text"
            placeholder="Seacrch"
            className="form-control me-4"
            id="search_by"
          />
          <div>
            <a href="javascript:void(0)" id="toggle_filters">
              <i className="bi bi-sliders2 text-body-secondary fs-3" />
            </a>
          </div>
        </div>
      </div>
      <div className="d-flex mb-4 big_card justify-content-between d-none filter_line">
        <div className="">
          <div className="row g-3 align-items-center">
            <div className="col-auto">
              <label htmlFor="fltr_name" className="col-form-label">
                Candidate Name
              </label>
            </div>
            <div className="col-auto">
              <input
                type="text"
                id="fltr_name"
                className="form-control bg-gray fltr_inputs"
              />
            </div>
          </div>
        </div>
        <div className="">
          <div className="row g-3 align-items-center">
            <div className="col-auto">
              <label htmlFor="fltr_category" className="col-form-label">
                Category
              </label>
            </div>
            <div className="col-auto">
              <select
                name="fltr_category"
                id="fltr_category"
                className="form-select fs-8 bg-gray fltr_inputs"
              >
                <option value="">Select an option</option>
                <option value="Women">Women</option>
                <option value="Pwd">Pwd</option>
                <option value="LGBTQI+">LGBTQI+</option>
                <option value="Veterans">Veterans</option>
                <option value="Retirees">Retirees</option>
              </select>
            </div>
          </div>
        </div>
        <div className="">
          <div className="row g-3 align-items-center">
            <div className="col-auto">
              <label htmlFor="fltr_date" className="col-form-label">
                Date
              </label>
            </div>
            <div className="col-auto">
              <input
                type="date"
                id="fltr_date"
                className="form-control bg-gray fltr_inputs"
              />
            </div>
          </div>
        </div>
        <div>
          <button
            id="filter_applicant"
            className="btn btn-block w-100 text-white"
            type="button"
          >
            Submit
          </button>
        </div>
      </div>
      <div className="big_card applicants_screen nrml">
        <ul id="candidate_list" className="list-unstyled applicants_list" />
      </div>
    </div>
  </div>
</>

      </DashboardTemplate>
    </>
  );
};

export default ApplicantsDetail;