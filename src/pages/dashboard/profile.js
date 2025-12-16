import { useState, useEffect } from "react";
import DashboardTemplate from "./dashboard_template";
import { postData } from "../../services/apiAxios";
import useEmployerStats from "../../hooks/useEmployerStats";
import Icon from "@reacticons/bootstrap-icons";
import DefaultImage from "../../assets/images/default-user.png";
import { CheckCircle } from "lucide-react";
const ProfilePage = () => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toggleState, setToggleState] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  //plan details
  const { stats } = useEmployerStats();
  //image upload
  const [selectedImage, setSelectedImage] = useState(null); // stores the actual file
  const [previewUrl, setPreviewUrl] = useState(DefaultImage);

  const employeeId = localStorage.getItem("employeeId");
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await postData("get-employee-details", { employeeId });
        //setPlans(res.data); // ✅ use res.data which is the array
        //if (res?.data) setEmployee(res.data);
        if (res?.data) setEmployee(res.data);
        setPreviewUrl(res.data.photo || DefaultImage);
        setToggleState({
          job_apply_notification: res.data.job_apply_notification === 1,
          post_answer_notification: res.data.post_answer_notification === 1,
          someone_mention: res.data.someone_mention === 1,
          new_launch: res.data.new_launch === 1,
          plan_subscription: res.data.plan_subscription === 1,
          newsletter_subscription: res.data.newsletter_subscription === 1,
        });
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);
  const handleEditClick = () => {
    setIsEditing((prev) => !prev);
  };
  if (loading) return <p>Loading plans...</p>;

  const handleToggle = async (key) => {
    const newValue = !toggleState[key];
    setToggleState((prev) => ({ ...prev, [key]: newValue }));

    const payload = {
      employeeId: employeeId,
      key,
      value: newValue,
    };
    try {
      const res = await postData("add-platform-setting", payload);
      console.log("Toggle API response:", res); // good to keep
      // check code instead of success
      if (res.code !== 200) {
        console.error("Failed to save toggle");
        // revert the toggle if API fails
        setToggleState((prev) => ({ ...prev, [key]: !newValue }));
      }
    } catch (err) {
      console.error(err);
      // revert the toggle on network error
      setToggleState((prev) => ({ ...prev, [key]: !newValue }));
    }
  };

  const {
    name,
    email,
    mobile,
    designation,
    user_id,
    registered_as,
    job_apply_notification,
    post_answer_notification,
    someone_mention,
    new_launch,
    plan_subscription,
    newsletter_subscription,
    photo,
    bio,
  } = employee;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result.split(",")[1]; // remove "data:image/...;base64,"
      setPreviewUrl(reader.result); // preview

      // send to backend
      try {
        const res = await postData("upload-image", {
          employeeId,
          image: base64String,
        });

        if (res?.success) {
          console.log("Uploaded:", res.photoUrl);
        } else {
          console.error("Upload failed", res.message);
        }
      } catch (err) {
        console.error(err);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <DashboardTemplate>
        <div className="row mb-3">
          <div className="col-12">
            <div className="big_card d-flex  justify-content-between align-items-center">
              <div className="profile_photo  d-flex align-items-center position-relative">
                {/* <img src={photo || DefaultImage} alt="" /> */}
                <img
                  src={previewUrl}
                  alt="Profile"
                  style={{ width: 100, height: 100, objectFit: "cover" }}
                />

                <input
                  type="file"
                  id="profile_upload"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                <a href="#" onClick={handleEditClick} className="edit_icn">
                  {/* <i className="bi bi-pencil-square" /> */}
                  <Icon name="pencil-square" />
                  <input
                    type="file"
                    id="profile_upload"
                    onChange={handleImageChange}
                  />
                </a>
                <div className="ms-4">
                  <h5 className="mb-1 user_name">{name}</h5>
                  <p className="mb-0 fs-9 text-body-secondary" id="user_email">
                    {email}
                  </p>
                </div>
              </div>
              <div className="d-flex">
                <button
                  id="overview"
                  className="btn btn-primary w-50 me-3 active"
                  type="button"
                >
                  Overview
                </button>
                <button
                  id="subscriptions"
                  className="col-6 btn btn-primary w-50"
                  type="button"
                >
                  Subscriptions
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row profile_frm mb-5">
          <div className="col-6">
            <div className="big_card">
              <p className="f-8 fw-medium">Platfrom Settings</p>
              <div>
                <p className="fs-9 text-body-secondary">Account</p>
                <ul className="list-unstyled">
                  <li>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input me-3 plat_sett_switch"
                        type="checkbox"
                        role="switch"
                        id="job_apply_notification"
                        checked={toggleState.job_apply_notification || false}
                        onChange={() => handleToggle("job_apply_notification")}
                      />
                      Email me when someone is applying for job
                    </div>
                  </li>
                  <li>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input me-3 plat_sett_switch"
                        type="checkbox"
                        role="switch"
                        id="post_answer_notification"
                        checked={toggleState.post_answer_notification || false}
                        onChange={() =>
                          handleToggle("post_answer_notification")
                        }
                      />
                      Email me when someone answers on my post
                    </div>
                  </li>
                  <li>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input me-3 plat_sett_switch"
                        type="checkbox"
                        role="switch"
                        id="someone_mention"
                        checked={toggleState.someone_mention || false}
                        onChange={() => handleToggle("someone_mention")}
                      />
                      Email me when someone mentions me
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <p className="fs-9 text-body-secondary">Notification</p>
                <ul className="list-unstyled">
                  <li>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input me-3 plat_sett_switch"
                        type="checkbox"
                        role="switch"
                        id="new_launch"
                        checked={toggleState.new_launch || false}
                        onChange={() => handleToggle("new_launch")}
                      />
                      New launches and projects
                    </div>
                  </li>
                  <li>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input me-3 plat_sett_switch"
                        type="checkbox"
                        role="switch"
                        id="plan_subscription"
                        checked={toggleState.plan_subscription || false} // ✅ correct
                        onChange={() => handleToggle("plan_subscription")}
                      />
                      Subscribe to Plans
                    </div>
                  </li>
                  <li>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input me-3 plat_sett_switch"
                        type="checkbox"
                        role="switch"
                        id="newsletter_subscription"
                        checked={toggleState.newsletter_subscription || false} // ✅ correct
                        onChange={() => handleToggle("newsletter_subscription")}
                      />
                      Subscribe to newsletter
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                {/* <ul className="list-unstyled">
                <li>
                  <div className="form-check form-switch">
                    
                  </div>
                </li>
                <li>
                  <div className="form-check form-switch">

                  </div>
                </li>
              </ul> */}
              </div>
            </div>
          </div>
          <div className="col-6">
            <div
              className="big_card"
              style={{ height: "100%", position: "relative" }}
            >
              <div
                id="otp_screen"
                style={{
                  display: "none",
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  background: "#fff",
                  opacity: "0.9",
                  zIndex: 999,
                  left: 0,
                  top: 0,
                }}
              >
                <a
                  style={{ float: "right", marginRight: 20, marginTop: 20 }}
                  className="otp_screen_close"
                >
                  Close
                </a>
                <div
                  style={{
                    width: 200,
                    margin: "0 auto",
                    marginTop: 200,
                    textAlign: "center",
                  }}
                >
                  <input
                    type="number"
                    id="otp_input"
                    placeholder="OTP"
                    style={{ width: 200, height: 40, textAlign: "center" }}
                  />
                  <button
                    id="verify_otp"
                    className="btn btn-block w-50 text-white"
                    type="button"
                    style={{ marginTop: 20 }}
                  >
                    Verify
                  </button>
                </div>
              </div>
              <p className="fs-8 fw-medium">
                Profile Information
                {/* <a href="#" className="float-end edit_btn_icon" onClick={handleEditClick}>
                {isEditing ? <Icon name="cloud-arrow-up-fill" /> : <Icon name="pencil-square" />}
              </a> */}
                {isEditing ? (
                  <button
                    className="float-end edit_btn_icon no-border"
                    onClick={handleEditClick}
                  >
                    <Icon name="cloud-arrow-up-fill" />
                  </button>
                ) : (
                  <button
                    className="float-end edit_btn_icon no-border"
                    onClick={handleEditClick}
                  >
                    <Icon name="pencil-square" />
                  </button>
                )}
              </p>
              <div className=" frm_inpts">
                <textarea
                  name=""
                  id="bio"
                  cols={30}
                  rows={2}
                  placeholder="Write your bio"
                  value={bio || ""}
                  disabled={!isEditing}
                  className={`form-control form-control-plaintext mb-3 ${
                    isEditing ? "edit" : " "
                  }`}
                />
                <div className="mb-3 row">
                  <label
                    htmlFor="full_name"
                    className="col-sm-3 col-form-label"
                  >
                    User Id:
                  </label>
                  <div className="col-sm-7">
                    <input
                      type=" text"
                      id="userId"
                      value={user_id || ""}
                      disabled={!isEditing}
                      className={`form-control form-control-plaintext ${
                        isEditing ? "edit" : " "
                      }`}
                    />
                  </div>
                </div>
                <div className="mb-3 row">
                  <label
                    htmlFor="full_name"
                    className="col-sm-3 col-form-label"
                  >
                    Full Name:
                  </label>
                  <div className="col-sm-7">
                    <input
                      type=" text"
                      disabled={!isEditing}
                      className={`form-control form-control-plaintext ${
                        isEditing ? "edit" : " "
                      }`}
                      id="full_name"
                      value={name || ""}
                    />
                  </div>
                </div>
                <div className="mb-3 row">
                  <label htmlFor="role" className="col-sm-3 col-form-label">
                    Role:
                  </label>
                  <div className="col-sm-7">
                    <input
                      type="text"
                      disabled={!isEditing}
                      className={`form-control form-control-plaintext ${
                        isEditing ? "edit" : " "
                      }`}
                      id="role"
                      value={designation || ""}
                    />
                  </div>
                </div>
                <div className="mb-3 row">
                  <label htmlFor="mobile" className="col-sm-3 col-form-label">
                    Mobile:
                  </label>
                  <div className="col-sm-6">
                    <input
                      type="text"
                      disabled={!isEditing}
                      className={`form-control form-control-plaintext  ${
                        isEditing ? "edit" : " "
                      }`}
                      id="mobile"
                      value={mobile || ""}
                    />
                  </div>
                  <div className="col-sm-3" id="mobile_verify_status">
                    <span className="text-success">
                      Verified <CheckCircle size={15} className="ms-2" />
                    </span>
                  </div>
                </div>
                <div className="mb-3 row">
                  <label htmlFor="email" className="col-sm-3 col-form-label">
                    Email:
                  </label>
                  <div className="col-sm-6">
                    <input
                      type="email"
                      disabled={!isEditing}
                      className={`form-control form-control-plaintext ${
                        isEditing ? "edit" : " "
                      }`}
                      id="email"
                      value={email || ""}
                    />
                  </div>
                  <div className="col-sm-3" id="email_verify_status">
                    <span className="text-success">
                      Verified <CheckCircle size={15} className="ms-2" />
                    </span>
                  </div>
                </div>
                {/* <div className="mb-3 row">
								    <label for="text" className="col-sm-2 col-form-label">Location</label>
								    <div className="col-sm-10">
								      <input type="text"  readonly className="form-control" id="text">
								    </div>
								  </div> */}
              </div>
            </div>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
            <div className="big_card">
              {stats && (
                <>
                  <p className="fs-8 fw-medium">Current Plan - {stats.plan}</p>
                  <ul className="d-flex flex-column_ fs-14 flex-wrap statslist">
                    {/* <li><strong>Plan Name:</strong> </li> */}
                    <li>
                      <strong>Start Date:</strong> {stats.start_date}
                    </li>
                    <li>
                      <strong>Expiry Date:</strong> {stats.expiry_date}
                    </li>
                    <li>
                      <strong>Jobs Posted:</strong> {stats.jobs_posted}
                    </li>
                    <li>
                      <strong>Jobs Allowed:</strong>{" "}
                      {stats.jobs_allowed ?? "Unlimited"}
                    </li>
                    <li>
                      <strong>Search Used:</strong> {stats.searchCount}
                    </li>
                    <li>
                      <strong>Search Allowed:</strong> {stats.search_allowed}
                    </li>
                    <li>
                      <strong>Profile Views Allowed:</strong>{" "}
                      {stats.profile_views_allowed}
                    </li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="row mb-5">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-4 px-3">
              <div>
                <p className="fw-bold fs-8 mb-0 ">
                  Archived Jobs/ Inactive Jobs
                </p>
              </div>
              <div className="d-flex">
                <input
                  type="text"
                  placeholder="Search"
                  className="form-control me-4"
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
                    <label htmlFor="fltr_jobtitle" className="col-form-label">
                      Job Title
                    </label>
                  </div>
                  <div className="col-auto">
                    <input
                      type="text"
                      id="fltr_jobtitle"
                      className="form-control bg-gray"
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
                      className="form-select fs-8 bg-gray"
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
                      Date Posted
                    </label>
                  </div>
                  <div className="col-auto">
                    <input
                      type="date"
                      id="fltr_date"
                      className="form-control bg-gray"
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
              <div className="table-responsive" style={{ minHeight: 300 }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th className="col">Job List</th>
                      {/* <th className="col">Current Job</th> */}
                      <th className="col">Status</th>
                      <th className="col">Category</th>
                      <th className="col">posted</th>
                      <th className="col">Action</th>
                    </tr>
                  </thead>
                  <tbody id="jobpost_list" className="applicants_list"></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </DashboardTemplate>
    </>
  );
};

export default ProfilePage;
