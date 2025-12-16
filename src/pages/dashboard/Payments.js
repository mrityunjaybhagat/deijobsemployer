import React, { useEffect, useState } from "react";
import DashboardTemplate from './dashboard_template';
import { postData } from "../../services/apiAxios";
const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const employeeId = localStorage.getItem("employeeId"); // retrieved from login
    useEffect(() => {
        const fetchPayments = async () => {
        try {
            //const employeeId = "04a206a706632171812eec874fb3556af667eb415e445eb0ad347e190dec47b6";
            const res = await postData("get-invoices", {employeeId});
            setPayments(res.data); // ✅ use res.data which is the array
        } catch (err) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
        };

        fetchPayments();
    }, []);
  return (
    <>
      <DashboardTemplate>
        <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h5 className="fw-semibold">Payment Histories</h5>
                    <p className="fw-medium fs-10 text-body-secondary mb-0">
                        
                    </p>
                </div>
                <div className="d-flex">
								    <input type="text" placeholder="Search" className="form-control me-4" id="search_by"/>								    
							    </div>
            </div>
        <div className='col-12 big_card job_details_box job_desc_view'>            
            <div className='table-responsive'>
{payments.length === 0 ? (
  <p className="text-muted">No payment history found.</p>
) : (
                <table className="table">
                    <thead>
                        <tr>
                            <th className="col-1">SN</th>
                            <th className="col-3">Order Id</th>
                            <th className="col-3">Payment Id</th>
                            <th className="col-2">Plans</th>
                            <th className="col-2">Expiring on</th>
                            <th className="col-2">Days</th>
                            <th className="col-2">Jobs</th>
                            <th className="col-2">Profile Views</th>
                            <th className="col-2">Searches</th>
                            <th className="col-2">Status</th>
                        </tr>
                    </thead>
                    <tbody id="job_posts">
                        {payments.map((payment,index) => (
                            <tr>
                                <td>{index + 1}</td>
                                <td>{payment.order_id}</td>
                                <td>{payment.payment_id}</td>
                                <td>{payment.plan}</td>
                                <td>{payment.expiry_date}</td>
                                <td>{payment.plan_details.validity_days}</td>
                                <td>{payment.plan_details.job_postings}</td>
                                <td>{payment.plan_details.profile_views}</td>
                                <td>{payment.plan_details.searches}</td>
                                {/* <td>{payment.status}</td> */}
                                <td
                                className={payment.status === "paid" ? "text-success fw-bold" : "text-danger fw-bold"}
                                >
                                {payment.status}
                                </td>
                            </tr>
                         ))}
                    </tbody>
                </table>
)}
            </div>
        </div>
      </DashboardTemplate>
    </>
  );
};

export default Payments;
