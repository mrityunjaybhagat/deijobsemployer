import React, { useState, useEffect } from 'react';
import DashboardTemplate from './dashboard_template';
import { postData } from "../../services/apiAxios";
const ApplicantsPage = () => {
	const [jobdata, setJobdata] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	useEffect(() => {
		const fetchJobdata = async () => {
		  try {
			//const employeeId = '04a206a706632171812eec874fb3556af667eb415e445eb0ad347e190dec47b6';
			const employeeId = localStorage.getItem("employeeId"); // retrieved from login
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
        <div className="big_card applicants_screen">
							<div className="d-flex justify-content-between align-items-center mb-4">
							    <div>
								    <h5 className="fw-semibold">Applicants</h5>
								    <p className="fw-medium fs-10 text-body-secondary mb-0">
                      <img src="../assets/images/tick.png" className="me-2" alt=""/>
                      <span id="total_applicant">0 </span> 
                      applications received <span className="fw-normal">this month</span>
                    </p>
							    </div>
							    <div className="d-flex">
								    <input type="text" placeholder="Search" className="form-control me-4" id="search_by"/>								    
							    </div>
							</div>
							<div className="table-responsive">
	{jobdata.length === 0 ? (
	<p className="text-muted">No payment history found.</p>
	) : (
		<table className="table">
		<thead>
			<tr>
				<th className="col-6">JOB POSTS</th>
				<th className="col-3">APPLICANTS</th>
				<th className="col-2">POSTED</th>
				<th className="col-1">STATUS</th>
			</tr>
		</thead>
		{jobdata.map((job,index) => (
		<tbody id="job_posts">
			<tr>
				<td><a className='txt-primary' href={`/applicants/${job.job_id}`}>{job.job_title}</a></td>
				<td>{job.applicants}</td>
				<td>{job.posted_on}</td>
				<td>{job.job_status}</td>
			</tr>
		</tbody>
		))}
	</table>
	)}
							</div>
						</div>
      </DashboardTemplate>
    </>
  );
};

export default ApplicantsPage;