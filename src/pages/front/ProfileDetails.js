import React, { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";
const ProfileDetials = () => {
  const location = useLocation();  // <-- get the current route's location object
  const { registerAs } = location.state || {}; // <-- now you can destructure
  return (
    <>
  <section>
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-6 py-5">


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



        <h5 className="txt-primary">Profile Details</h5>
        <div className="profile_form_div p-4">
          <form action="javascript:void(0)">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name*
              </label>
              <input
                type="text"
                className="form-control required fs-8"
                id="name"
                placeholder="Enter your name"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="designation" className="form-label">
                Designation*
              </label>
              <input
                type="text"
                className="form-control required fs-8"
                id="designation"
                placeholder="Enter your Designation"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="organization" className="form-label">
                Organization*
              </label>
              <input
                type="text"
                className="form-control required fs-8"
                id="organization"
                placeholder="Enter your Company Name"
              />
            </div>
            {/* <div className="mb-3">
							    <label for="official_email" className="form-label">Official Email*</label>
							    <input type="email" className="form-control required fs-8" id="official_email" placeholder="Enter your Official Email">	
							</div> */}
            <div className="mb-3">
              <label htmlFor="mobile" className="form-label">
                Mobile Number*
              </label>
              <input
                type="text"
                className="form-control required fs-8"
                id="mobile"
                placeholder="Enter contact details"
              />
            </div>
            {/* 	<div className="mb-3">
							    <label for="landline_no" className="form-label">Landline Number*</label>
							    <input type="text" className="form-control required fs-8" id="landline_no" placeholder="Enter Landline Number">	
							</div> */}
            <div className="mb-3">
              <label htmlFor="total_exp_hiring" className="form-label">
                Total Experience in Hiring*
              </label>
              <input
                type="text"
                className="form-control required fs-8"
                id="total_exp_hiring"
                placeholder="Enter experience in years"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="industri" className="form-label">
                Industry*
              </label>
              <select
                name=""
                id="industri"
                className="form-select fs-8 select2 required"
              ></select>
            </div>
            <div>
              <button
                className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3 "
                id="save_employee_profile"
                data-loading-text="<i className='fa fa-circle-o-notch fa-spin'></i> Saving..."
              >
                Next
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  );
};

export default ProfileDetials;