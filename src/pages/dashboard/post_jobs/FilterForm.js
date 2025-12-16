import React, { useState, useEffect } from 'react';
const FilterForm = () => {
  return (
    <>
  <h5 className="txt-primary fw-semibold mb-4">Filter Jobs</h5>
  <form action="javascript:void(0);">
    <div className="mb-3">
      <label htmlFor="flt_jobtitle" className="form-label">
        Job Title
      </label>
      <input
        type="text"
        className="form-control fs-8"
        id="flt_jobtitle"
        placeholder="Enter job title"
      />
    </div>
    <div className="mb-3">
      <label htmlFor="flt_role" className="form-label">
        Role
      </label>
      <input
        type="text"
        className="form-control fs-8 ui-autocomplete-input"
        id="flt_role"
        placeholder="Enter job role"
      />
    </div>
    {/* <div className="mb-3">
							    <label for="flt_location" className="form-label">Location</label>
							    <input type="text" className="form-control fs-8" id="flt_location" placeholder="Enter Job Location">
							</div> */}
    <div className="mb-3">
      <label htmlFor="flt_industry" className="form-label">
        Industry*
      </label>
      <input
        type="text"
        className="form-control fs-8 ui-autocomplete-input"
        id="flt_industry"
        placeholder="Enter industry"
      />
    </div>
    <div className="row mb-3">
      <div className="col-6">
        <label htmlFor="flt_min_exp" className="form-label">
          Minimum Experience*
        </label>
        <input
          type="number"
          className="form-control fs-8"
          id="flt_min_exp"
          placeholder="Enter Minimum Experience"
        />
      </div>
      <div className="col-6">
        <label htmlFor="flt_max_exp" className="form-label">
          Maximum Experience*
        </label>
        <input
          type="number"
          className="form-control fs-8"
          id="flt_max_exp"
          placeholder="Enter Maximum Experience"
        />
      </div>
    </div>
    <div className="mb-3">
      <label htmlFor="flt_salary" className="form-label">
        Salary*
      </label>
      <select
        name="flt_salary"
        id="flt_salary"
        className="form-select fs-8 pcholder"
      >
        <option value="">Select an option</option>
        <option value={1}>0-3 Lakhs</option>
        <option value={2}>3-6 Lakhs</option>
        <option value={3}>6-10 Lakhs</option>
        <option value={4}>10-15 Lakhs</option>
        <option value={5}>15-25 Lakhs</option>
        <option value={6}>25-50 Lakhs</option>
        <option value={7}>50-75 Lakhs</option>
        <option value={8}>75-100 Lakhs</option>
        <option value={9}>1-5 Cr</option>
        <option value={10}>5+Cr</option>
      </select>
    </div>
    <div className="mt-5">
      <button
        className="btn btn-block  text-white py-2 px-5  my-3 "
        id="apply_filtr"
      >
        Apply Filter
      </button>
    </div>
  </form>
    </>
  );
};

export default FilterForm;