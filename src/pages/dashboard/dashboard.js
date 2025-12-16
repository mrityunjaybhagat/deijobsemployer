import React, { useState, useEffect } from 'react';
import DashboardTemplate from './dashboard_template';
import { postData } from "../../services/apiAxios";
import icons from '../../assets/icons';
import images from '../../assets/images';
const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [jobdata, setJobdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const employeeId = localStorage.getItem("employeeId");
        const res = await postData("employer-dash-data", { userId: employeeId });
        setData(res.data); // res.data is the object
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

    useEffect(() => {
      const fetchJobdata = async () => {
        try {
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
  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (!data) return <p>No data found</p>;
  return (
    <>
      <DashboardTemplate>
        <div className="row mb-5 dashboard_kpi">
          {!data? (
            <p className="text-muted">No data found.</p>
          ) : (
            <>
						<div className="col-3">
							<div className="card_box">
								<p>Total Job Postings</p>
                <img src={icons["posting.png"]} alt="posting"/>
								<h5 id="total_job_posting">{data.job_posted}</h5>
							</div>
						</div>
						<div className="col-3">
							<div className="card_box">
								<p>Applications Received</p>
								<img src={icons["applications.png"]} alt="applications"/>
								<h5 id="total_app_received">{data.total_received_applicants?.total_application || 0}</h5>
							</div>
						</div>
						<div className="col-3">
							<div className="card_box">
								<p>Total Candidates</p>
                <img src={icons["candidates.png"]} alt="candidates" />
								<h5 id="total_candidates">0</h5>
							</div>
						</div>
						<div className="col-3">
							<div className="card_box">
								<p>Today’s Users</p>
                <img src={icons["candidates.png"]} alt="Users" />
								<h5 id="todays_user">0</h5>
							</div>
						</div>
            </>
          )};
					</div>
        
        <div className="row mb-5">
  <div className="col-6">
    <div className="card_box_big">
      <img src={images['dashboard-1.jpeg']} className="w-100" alt="" />
      <div>
        <p className="fs-7 fw-bold">Creating an Inclusive Workplace</p>
        <p className="fs-10">
          Welcome to a New Era of Inclusion in the Indian Job Market.
          <br /> At DEI Jobs, we believe that diversity is the lifeblood of
          progress! <br /> We are on a mission to transform the Indian job
          market by <br />
          fostering a culture of inclusivity and creating an equitable future{" "}
          <br />
          for everyone!
        </p>
      </div>
    </div>
  </div>
  <div className="col-6">
    <div className="card_box_big">
      <img src={images['dashboard-1.jpeg']}  className="w-100" alt="" />
      <div>
        <p className="fs-7 fw-bold">Driving Innovation Through Diversity</p>
        <p className="fs-10">
          A Diverse workforce brings fresh ideas and creativity to the table,
          <br /> propelling your organization to new heights. We're committed{" "}
          <br />
          to bridging the gap and connecting you with exceptional <br />
          professionals who bring unique perspectives and skills to <br />
          your organization.
        </p>
      </div>
    </div>
  </div>
</div>




        <div className="row">
						<div className="col-12">
							<div className="big_card">
								<div className="d-flex justify-content-between align-items-center mb-5">
								    <div>
									    <h5 className="fw-semibold">My Job Posts</h5>
									    <p className="fw-medium fs-10 text-body-secondary mb-0">
                        <img src="images/icon/tick.png" className="me-2" alt=""/>
                        <span id="this_month_applicant">0</span> applications received 
                        <span className="fw-normal">this month</span></p>
								    </div>
								    <div>
									    <a href="/employer/posted-jobs"><button className="btn btn-block text-white py-2 px-5 ">Post a Job</button></a>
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
						</div>
					</div>
      </DashboardTemplate>
    </>
  );
};

export default DashboardPage;



