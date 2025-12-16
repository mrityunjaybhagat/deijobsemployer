import React, { useState, useEffect } from 'react';
import serviceimage from '../../assets/images/resume-database.jpg'
const Services = () => {
  return (
    <>
<section>
  <div className="container py-5">
    <h2 className="text-center mb-4">Our Services</h2>
    <p className="fs-7 fw-semibold text-center">
      For employers who need great people. Find Better, Faster.
    </p>
    <div className="row mt-5">
      <div className="col-12 col-md-4 mb-3 mb-md-5">
        <div>
          <img className="w-100" src={serviceimage} alt="" />
          <h4 className="fw-semibold mt-3">Unlimited Job Postings</h4>
          <p className="fw-light text-body-secondary">
            As an employer on our platform, you'll have the freedom to post an
            unlimited number of job listings, allowing you to find the perfect
            candidates for your diverse workforce needs.
          </p>
        </div>
      </div>
      <div className="col-12 col-md-4 mb-3 mb-md-5">
        <div>
          <img className="w-100" src={serviceimage} alt="" />
          <h4 className="fw-semibold mt-3">Access To Diverse Candidates</h4>
          <p className="fw-light text-body-secondary">
            Gain access to a rich pool of talented individuals from
            underrepresented communities, including women, persons with
            disabilities, LGBTQ individuals, veterans (Army, Navy, Airforce),
            and retirees. We connect you with the diverse talent across various
            industries in India.
          </p>
        </div>
      </div>
      <div className="col-12 col-md-4 mb-3 mb-md-5">
        <div>
          <img className="w-100" src={serviceimage} alt="" />
          <h4 className="fw-semibold mt-3">Only D&amp;I Job Portal in India</h4>
          <p className="fw-light text-body-secondary">
            We are proud to be India’s exclusive platform dedicated to diversity
            and inclusion. By choosing us, you're joining a community committed
            to fostering an inclusive workplace culture.
          </p>
        </div>
      </div>
      <div className="col-12 col-md-4 mb-3 mb-md-5">
        <div>
          <img className="w-100" src={serviceimage} alt="" />
          <h4 className="fw-semibold mt-3">
            Access to India’s Top HR Agencies
          </h4>
          <p className="fw-light text-body-secondary">
            Collaborate with India's leading HR agencies to streamline your
            hiring process and access top-tier talent. Our partnerships across
            industries ensure you have the best candidates at your disposal.
          </p>
        </div>
      </div>
      <div className="col-12 col-md-4 mb-3 mb-md-5">
        <div>
          <img className="w-100" src={serviceimage} alt="" />
          <h4 className="fw-semibold mt-3">
            Stay up-to-date with marketing trends
          </h4>
          <p className="fw-light text-body-secondary">
            Stay ahead of the curve by staying informed about the latest trends
            in HR and recruitment. Access our daily blogs and updates on HR
            topics, market trends, and more to keep your hiring strategies
            current and effective.
          </p>
        </div>
      </div>
      <div className="col-12 col-md-4 mb-3 mb-md-5">
        <div>
          <img className="w-100" src={serviceimage} alt="" />
          <h4 className="fw-semibold mt-3">
            Share Your Job Postings on Other Platforms
          </h4>
          <p className="fw-light text-body-secondary">
            We provide you with the tools to amplify your recruitment efforts,
            increase visibility of your job listing and attract a broader range
            of applicants by easily sharing your job postings on other relevant
            platforms.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  );
};

export default Services;