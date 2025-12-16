import React, { useState, useEffect } from "react";
import DashboardTemplate from "./dashboard_template";
import { postData } from "../../services/apiAxios";
import logo from '../../assets/images/logo.png';
const InvoicesPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeInvoice, setActiveInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");
  //const employeeId = "04a206a706632171812eec874fb3556af667eb415e445eb0ad347e190dec47b6";
  const employeeId = localStorage.getItem("employeeId"); // retrieved from login
  //
  const [previewUrl, setPreviewUrl] = useState('');
  const previewTransactions = () => {
    const token = localStorage.getItem('employeeId');
    setPreviewUrl(`https://deijobs.in/deijobs-api/api/transactions/preview?html=1&employeeId=${employeeId}`);
  };


  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const employeeId =
          "04a206a706632171812eec874fb3556af667eb415e445eb0ad347e190dec47b6";
        const res = await postData("get-invoices", { employeeId });
        setInvoices(res.data || []);
        setActiveIndex(0); // first active by default
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  const handleSelectInvoice = async (invoice, index) => {
    setActiveIndex(index);
    setDetailLoading(true);

    try {
      //const res = await postData("get-invoice-details", { invoiceId: invoice.id });
      const res = await postData(`get-invoice-details/${invoice.id}`);
      setActiveInvoice(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  // load first invoice details once list ready
  useEffect(() => {
    if (invoices.length > 0) {
      handleSelectInvoice(invoices[0], 0);
    }
  }, [invoices]);


const downloadInvoicePdf = async (invoiceId) => {
  try {
    const res = await fetch('https://deijobs.in/deijobs-api/api/invoices/download', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', // important!
      },
      body: JSON.stringify({ invoiceId }), // <-- payload here
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice_${invoiceId}.pdf`;
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error('PDF download failed', err);
  }
};


  return (
    <DashboardTemplate>
      <div className="row mb-5">
        {/* LEFT: Invoice List */}
        <div className="col-3 job_list_box">
          {loading ? (
            <p>Loading invoices...</p>
          ) : invoices.length === 0 ? (
            <p className="text-muted">No payment history found.</p>
          ) : (
            <ul className="list-unstyled job_list_li">
              {invoices.map((invoice, index) => (
                <li
                  key={invoice.id}
                  className={`job_post job_post81856 ${
                    index === activeIndex ? "active" : ""
                  }`}
                  onClick={() => handleSelectInvoice(invoice, index)}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <strong>Invoice #{invoice.id}</strong>
                  <br />
                  Amount: {invoice.amount || "-"} |{" "}
                  <span className="text-muted">
                    {invoice.status || "pending"}
                  </span>
                  <br />
                  Date: {invoice.start_date || "-"}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RIGHT: Invoice Details */}
        <div id="invoice_data" className="col-md-9">
        {activeInvoice ? (
          <div className="invoice_wrapper">
            <div className="blue_bar col-md-12 mb-5"></div>
            <div className="col-md-12">
            {/* HEADER */}
            <div className="row gy-3 mb-3">
              <div className="col-6">
                <a className="d-block text-start" href="#!">
                  <img
                    src={logo}
                    className="img-fluid"
                    alt="Deijobs Logo"
                    width="135"
                    height="44"
                  />
                </a>
              </div>

              <div className="col-6">
                <div className="d-flex">
                  <h6>From</h6>
                  <div className="det_row">
                    <address>
                      <strong>DEI JOBS PRIVATE LIMITED</strong>
                      <br />
                      CIN no: U78100HR2023PTC112021
                      <br />
                      Address: 74 Techno Park, 74/II, 2nd Floor, "C" Cross
                      Road, Opp. Gate No. 2, Seepz, Andheri East Mumbai 400093.
                      <br />
                      Phone: (949) 494-7695
                      <br />
                      Email: email@domain.com
                    </address>
                  </div>
                </div>
              </div>
            </div>

            {/* INVOICE DETAILS */}
            <div className="row mb-3">
              <div className="col-6 col-sm-6 col-md-6">
                <h4 className="row">
                  <span className="col-6">Invoice #</span>
                </h4>
                <div className="d-flex">
                  <div>
                    <p>Invoice ID</p>
                    <p>Invoice Number</p>
                    <p>Date</p>
                    <p>Start Date</p>
                    <p>End Date</p>
                    <p>Status</p>
                  </div>
                  <div className="det_row">
                    <p>{activeInvoice.order_id}</p>
                    <p>{activeInvoice.order_id}</p>
                    <p>{activeInvoice.created_at}</p>
                    <p>{activeInvoice.start_date || "--"}</p>
                    <p>{activeInvoice.expiry_date || "--"}</p>
                    <p>{activeInvoice.status || "Paid"}</p>
                  </div>
                </div>
              </div>

              <div className="col-6 col-sm-6 col-md-6">
                <div className="d-flex">
                  <h6>Paid By</h6>
                  <div className="det_row">
                    <address>
                      <strong>{activeInvoice.client_name}</strong>
                      <br />
                      {activeInvoice.company_name}
                      <br />
                      {activeInvoice.client_address}
                      <br />
                      {activeInvoice.client_country}
                      <br />
                      Phone: {activeInvoice.client_phone}
                      <br />
                      Email: {activeInvoice.client_email}
                    </address>
                  </div>
                </div>
              </div>
            </div>

            {/* TABLE */}
            <div className="row mb-3">
              <div className="col-12">
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th scope="col" className="text-uppercase_">
                          Description
                        </th>
                        <th
                          scope="col"
                          className="text-uppercase_ text-end"
                        >
                          Unit Price
                        </th>
                        <th scope="col" className="text-uppercase_">
                          Quantity
                        </th>
                        <th
                          scope="col"
                          className="text-uppercase_ text-end"
                        >
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody className="table-group-divider">
                      <tr>
                        <td>{activeInvoice.plan_description}</td>
                        <td className="text-end">
                          ₹ {activeInvoice.amount}/-
                        </td>
                        <td scope="row">1</td>
                        <td className="text-end">
                          ₹ {activeInvoice.amount}/-
                        </td>
                      </tr>
                      <tr>
                        <td colSpan="3" className="text-end">
                          GST (18%)
                        </td>
                        <td className="text-end">
                          ₹{" "}
                          {(
                            (activeInvoice.amount * 0.18).toFixed(2)
                          )}/-
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          colSpan="3"
                          className="text-uppercase text-end"
                        >
                          Total
                        </th>
                        <td className="text-end">
                          ₹{" "}
                          {(
                            activeInvoice.amount * 1.18
                          ).toFixed(2)}
                          /-
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* DOWNLOAD BUTTON */}
            <div className="blue_bar col-md-12 mb-5"></div>
            <div className="row">
              <div className="col-12 text-end">
                {/* <button onClick={previewTransactions}>Preview Transactions</button> */}
                    {previewUrl && (
                      <iframe
                        src={previewUrl}
                        style={{ width: '100%', height: '600px', border: '1px solid #ccc' }}
                        title="Transaction Preview"
                      />
                    )}
                <button
                  type="button"
                  className="btn btn-primary mb-3"
                  onClick={() => downloadInvoicePdf(activeInvoice.id)}
                >
                  Download Invoice
                </button>
              </div>
            </div>
          </div>
        </div>

        
        ) : (
          <p className="text-center mt-5 text-muted">
            Select an invoice to view details
          </p>
        )}
      </div>
      </div>
    </DashboardTemplate>
  );
};

export default InvoicesPage;
