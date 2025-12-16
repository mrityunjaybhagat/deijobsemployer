import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardTemplate from "./dashboard_template";
import { postData } from "../../services/apiAxios";
import { Mail, Phone, MessageCircle, Download } from "lucide-react";

const CandidateProfile = () => {
  const { cidId } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCandidate();
  }, [cidId]);

  const fetchCandidate = async () => {
    try {
      const employeeId = localStorage.getItem("employeeId");
      const res = await postData("get-candidate-data", {
        userId: cidId,
        employeeId,
      });

      if (res.code === 200) {
        const user = res.data.user_data;
        setCandidate({
          ...user,
          skills: user.skills ? user.skills.split(",") : [],
          work_exp: res.data.work_experience || [],
          education: res.data.education_data || [],
          languages: user.languages ? user.languages.split(",") : [],
          certifications: res.data.certifications_data || [],
          pref_location: user.preferred_location
            ? user.preferred_location.split(",")
            : [],

        });
      }
    } catch (err) {
      console.log("Error fetching candidate", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dob) => {
  if (!dob || dob === "0000-00-00") return null;

  const birthday = new Date(dob);
  if (isNaN(birthday)) return null;

  const diff = Date.now() - birthday.getTime();
  const ageDate = new Date(diff);

  return Math.abs(ageDate.getUTCFullYear() - 1970);
};

  if (loading) return <div className="text-center p-4">Loading...</div>;
  if (!candidate) return <div>No data found</div>;

  return (
    <DashboardTemplate>
      {/* HEADER SECTION */}
      <div className="d-flex p-4 big_card">
        <div className="me-3">
          <img
            src={
              candidate.candidate_profile_picture ||
              "https://deijobs.in/uploads/profile/user_default.png"
            }
            className="img_icn"
            alt="User Profile"
          />
        </div>

        <div className="w-100">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="txt-primary user_name fs-5 mb-0">
              {candidate.name}  <span>({candidate.gender}, {calculateAge(candidate.dob) !== null ? `${calculateAge(candidate.dob)} Years` : "N/A"})</span>
            </h4>

            <div className="fs-7 d-flex align-items-center gap-2">
              <a
                href={candidate.candidate_resume}
                target="_blank"
                rel="noreferrer"
                download
                >
                <Download size={18} />
              </a>


              <a href={`mailto:${candidate.email}`}>
                <Mail size={18} />
              </a>

              <a href={`tel:${candidate.mobile}`}>
                <Phone size={18} />
              </a>

              <a href={`https://wa.me/${candidate.mobile}`}>
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div className="user_name1">
            <span>{candidate.job_role}</span>
          </div>

          <div className="mt-2" id="sub_icons">
            <span className="me-4">
              <i className="bi bi-briefcase-fill"></i> {candidate.experience}{" "}
              Year(s)
            </span>
            <span className="me-4">
              <i className="bi bi-wallet-fill"></i> 0
            </span>
            <span className="me-4">
              <i className="bi bi-geo-alt-fill"></i> {candidate.location}
            </span>
            <span className="me-4">
              <i className="bi bi-people-fill"></i> {candidate.dni_category}
            </span>
          </div>

          <div className="row mt-3 applicants_list">
            <div className="col-2 label">Current</div>
            <div className="col-10 label-val">

{candidate.work_exp
  .filter(exp => exp.is_current_company == 1)
  .slice(0, 1)
  .map((exp, i) => (
    <p key={i}>
      {exp.role_name}, {exp.company_name}
    </p>
  ))}

            </div>

            <div className="col-2 label">Previous</div>
            <div className="col-10 label-val">
{candidate.work_exp
  .filter(exp => exp.is_current_company == 0)
  .slice(0, 1)
  .map((exp, i) => (
    <p key={i}>
      {exp.role_name}, {exp.company_name}
    </p>
  ))}

            </div>

            <div className="col-2 label">Education</div>
            <div className="col-10 label-val">
{candidate.education.length ? (
  candidate.education.slice(0, 1).map((edu, i) => (
    <p key={i}>
      {edu.degree}, {edu.university || "Institute not available"},{" "}
      {edu.passing_year || "Year not available"}
    </p>
  ))
) : (
  <p></p>
)}

            </div>

            <div className="col-2 label">Pref. Location</div>
            <div className="col-10 label-val skills_pills">
              {candidate.pref_location.map((loc, i) => (
                <span key={i} className="skill-pill">
                  {loc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PROFILE DETAILS */}
      <div className="big_card p-4 mt-4 cv_section">
        <h6 className="mb-0">
          <span className="txt-primary cv_head position-relative">Profile Details</span>
        </h6>
        <hr />
        <p>{candidate.profile_desc || "No Description Available"}</p>

        <p className="mt-3">Key Skills</p>
        <div className="skills_pills">
          {candidate.skills.length
            ? candidate.skills.map((s, i) => (
                <span key={i} className="skill-pill">
                  {s}
                </span>
              ))
            : "No Skills Found"}
        </div>
      </div>

      {/* WORK EXPERIENCE */}
     <div className="big_card p-4 mt-4 cv_section">
  <h6 className="mb-0">
    <span className="txt-primary cv_head position-relative">Work Experience</span>
  </h6>
  <hr />

  <div className="mt-3">
    {candidate.work_exp.length > 0 ? (
      candidate.work_exp.map((exp, i) => (
        <div className="d-flex mb-4" key={i}>
          <img
            src="https://deijobs.in/uploads/image_thumb.jpeg"
            className="img_icn"
            alt=""
          />

          <div className="ms-3">
            <p>
              {exp.role_name}, {exp.company_name}
            </p>
            {/* <p>
              {exp.start_date} – {exp.end_date || "Present"}
            </p> */}
          </div>
        </div>
      ))
    ) : (
      <p>No Work Experience Available</p>
    )}
  </div>
</div>

      {/* EDUCATION */}
<div className="big_card p-4 mt-4 cv_section">
  <h6 className="mb-0">
    <span className="txt-primary cv_head position-relative">Education</span>
  </h6>
  <hr />

  {candidate.education.length ? (
    candidate.education.map((edu, i) => (
        <div className="d-flex mb-4" key={i}>
          <img
            src="https://deijobs.in/uploads/degree.png"
            className="img_icn"
            alt=""
          />
        <div key={i} className="mb-2">
            <p><strong>{edu.degree}</strong></p>
            <p>{edu.university || "Institute not available"}</p>
            <p>{edu.passing_year || "Year not available"}</p>
        </div>
      </div>
    ))
  ) : (
    <p>No Education Data</p>
  )}
</div>

<div className="big_card p-4 mt-4 cv_section">
  <h6 className="mb-0">
    <span className="txt-primary cv_head position-relative">
      Language Known
    </span>
  </h6>
  <hr />

  <div id="languages" className="skills_pills">
    {candidate.languages.length ? (
      candidate.languages.map((lang, i) => (
        <span key={i} className="skill-pill">
          {lang.trim()}
        </span>
      ))
    ) : (
      <p>No Languages Found</p>
    )}
  </div>
</div>
<div className="big_card p-4 mt-4 cv_section">
  <h6 className="mb-0">
    <span className="txt-primary cv_head position-relative">
      Personal Details
    </span>
  </h6>
  <hr />

  <div className="row" id="personal_details">
    <div className="col-2">Date of Birth</div>
    <div className="col-10">{candidate.dob || "N/A"}</div>

    <div className="col-2">Gender</div>
    <div className="col-10">{candidate.gender || "N/A"}</div>

    <div className="col-2">Mobile</div>
    <div className="col-10">{candidate.mobile || "N/A"}</div>

    <div className="col-2">Email</div>
    <div className="col-10">{candidate.email || "N/A"}</div>

    <div className="col-2">Location</div>
    <div className="col-10">{candidate.location || "N/A"}</div>

    <div className="col-2">DNI Category</div>
    <div className="col-10">{candidate.dni_category || "N/A"}</div>

    <div className="col-2">Experience</div>
    <div className="col-10">{candidate.experience} Year(s)</div>
  </div>
</div>

<div className="big_card p-4 mt-4 cv_section">
  <h6 className="mb-0">
    <span className="txt-primary cv_head position-relative">
      Desired Job Details
    </span>
  </h6>
  <hr />

  <div className="row" id="desired_details">
    <div className="col-2">Job Role</div>
    <div className="col-10">{candidate.job_role || "N/A"}</div>

    <div className="col-2">Preferred Job Type</div>
    <div className="col-10">{candidate.preferred_job_type || "N/A"}</div>

    <div className="col-2">Preferred Location</div>
    <div className="col-10">
      {candidate.pref_location.length ? (
        candidate.pref_location.join(", ")
      ) : (
        "N/A"
      )}
    </div>

    <div className="col-2">Desired Salary</div>
    <div className="col-10">
      {candidate.desired_salary && candidate.desired_salary !== "0"
        ? candidate.desired_salary
        : "Not Specified"}
    </div>

    <div className="col-2">Category</div>
    <div className="col-10">{candidate.dni_category || "N/A"}</div>

    <div className="col-2">Experience</div>
    <div className="col-10">{candidate.experience} Year(s)</div>
  </div>
</div>


    </DashboardTemplate>
  );
};

export default CandidateProfile;
