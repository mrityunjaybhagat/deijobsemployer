import React, { useState, useEffect } from 'react';
const FAQpage = () => {
  return (
    <>
        <section className="main_container">
  <div className="container">
    <h1 className="mb-4">FAQs</h1>
    <main>
      <div className="row mb-5">
        <div className="accordion" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                1. What is DEI Jobs for recruiters?
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse show"
              aria-labelledby="headingOne"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs is a specialized job portal focused on promoting
                diversity, equity, and inclusivity in the Indian job market. Our
                platform connects employers with candidates who are committed to
                fostering diverse and inclusive workplaces.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                aria-expanded="false"
                aria-controls="collapseTwo"
              >
                2. Can employers post job listings on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapseTwo"
              className="accordion-collapse collapse"
              aria-labelledby="headingTwo"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                Yes, employers can post job listings on DEI Jobs to attract a
                diverse range of candidates who share a commitment to diversity
                and inclusion.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingThree">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                aria-expanded="false"
                aria-controls="collapseThree"
              >
                3. How can I post job openings on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapseThree"
              className="accordion-collapse collapse"
              aria-labelledby="headingThree"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                To post job openings on DEI Jobs, create a recruiter account and
                follow the easy steps to list your job opportunities. Our
                user-friendly platform allows you to reach a diverse pool of
                qualified candidates.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingFour">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseFour"
                aria-expanded="false"
                aria-controls="collapseFour"
              >
                4. Are there any specific industries or sectors that DEI Jobs
                caters to for recruiters?
              </button>
            </h2>
            <div
              id="collapseFour"
              className="accordion-collapse collapse"
              aria-labelledby="headingFour"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs is open to job listings across all industries and
                sectors. We encourage employers from various fields to promote
                diversity and inclusivity.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingFive">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseFive"
                aria-expanded="false"
                aria-controls="collapseFive"
              >
                5. How can DEI Jobs help employers build their diversity and
                inclusion efforts?
              </button>
            </h2>
            <div
              id="collapseFive"
              className="accordion-collapse collapse"
              aria-labelledby="headingFive"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs provides employers with resources, tools, and access to
                a diverse candidate pool to help them build and strengthen their
                diversity and inclusion initiatives. We also offer guidance and
                best practices to promote a more inclusive workplace.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingSix">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseSix"
                aria-expanded="false"
                aria-controls="collapseSix"
              >
                6. What makes DEI Jobs stand out in the Indian job market?
              </button>
            </h2>
            <div
              id="collapseSix"
              className="accordion-collapse collapse"
              aria-labelledby="headingSix"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs is unique in its focus on promoting diversity, equity,
                and inclusivity. We provide a platform where employers and job
                seekers can connect over shared values, leading to more
                inclusive workplaces in India.
                <ul>
                  <li>
                    <b>Only D&amp;I Job Portal in India:</b> We are proud to be
                    India’s exclusive platform dedicated to diversity and
                    inclusion. By choosing us, you're joining a community
                    committed to fostering an inclusive workplace culture.
                  </li>
                  <li>
                    <b>Access to India’s Top HR Agencies:</b> Collaborate with
                    India's leading HR agencies to streamline your hiring
                    process and access top-tier talent. Our partnerships across
                    industries ensure you have the best candidates at your
                    disposal.
                  </li>
                  <li>
                    <b>Stay up-to-date with marketing trends:</b> Stay ahead of
                    the curve by staying informed about the latest trends in HR
                    and recruitment. Access our daily blogs and updates on HR
                    topics, market trends, and more to keep your hiring
                    strategies current and effective.
                  </li>
                  <li>
                    <b>Share Your Job Postings on Other Platforms:</b> We
                    provide you with the tools to amplify your recruitment
                    efforts, increase visibility of your job listing, and
                    attract a broader range of applicants by easily sharing your
                    job postings on other relevant platforms.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading7">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse7"
                aria-expanded="false"
                aria-controls="collapse7"
              >
                7. Is DEI Jobs only for full-time job listings, or can employers
                post part-time, freelance, and internship opportunities too?
              </button>
            </h2>
            <div
              id="collapse7"
              className="accordion-collapse collapse"
              aria-labelledby="heading7"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs welcomes all types of job listings, including
                full-time, part-time, freelance, and internship opportunities.
                Our goal is to make diverse and inclusive job opportunities
                accessible to everyone.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading8">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse8"
                aria-expanded="false"
                aria-controls="collapse8"
              >
                8. How can I promote my employer brand on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapse8"
              className="accordion-collapse collapse"
              aria-labelledby="heading8"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs offers tools to enhance your employer brand, such as
                positive company reviews, showcasing your knowledge, managing
                your network, highlighting CSR activities, and more. These tools
                project the right image of your organization, ultimately
                strengthening your employer brand.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading9">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse9"
                aria-expanded="false"
                aria-controls="collapse9"
              >
                9. What if I haven't received relevant responses to my job
                listing on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapse9"
              className="accordion-collapse collapse"
              aria-labelledby="heading9"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                If you haven't received relevant responses to your job listing,
                you can use search filters to narrow down your search results,
                reach out to candidates directly, and explore other networking
                options within the platform.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading10">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse10"
                aria-expanded="false"
                aria-controls="collapse10"
              >
                10. Can employers view my personal dashboard on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapse10"
              className="accordion-collapse collapse"
              aria-labelledby="heading10"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                No, your personal dashboard is private and cannot be viewed by
                other users or employers.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading11">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse11"
                aria-expanded="false"
                aria-controls="collapse11"
              >
                11. How long does a job posting stay active on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapse11"
              className="accordion-collapse collapse"
              aria-labelledby="heading11"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                A job posting on DEI Jobs remains active until the application
                deadline is crossed or until you manually mark it as inactive.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading12">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse12"
                aria-expanded="false"
                aria-controls="collapse12"
              >
                12. Does DEI Jobs guarantee relevant candidates for my job
                listing?
              </button>
            </h2>
            <div
              id="collapse12"
              className="accordion-collapse collapse"
              aria-labelledby="heading12"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs does not guarantee relevant candidates, but we work
                diligently to ensure our platform attracts candidates with the
                skill sets and backgrounds that align with your job listings.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading13">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse13"
                aria-expanded="false"
                aria-controls="collapse13"
              >
                13. Can I make changes to an active job listing on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapse13"
              className="accordion-collapse collapse"
              aria-labelledby="heading13"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                You can edit an active job posting by going to the "Review
                currently active job postings" section or writing to us at
                help@deijobs.in.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading14">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse14"
                aria-expanded="false"
                aria-controls="collapse14"
              >
                14. How long will it take for my job posting to appear on the
                website?
              </button>
            </h2>
            <div
              id="collapse14"
              className="accordion-collapse collapse"
              aria-labelledby="heading14"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                Job postings on DEI Jobs are reflected instantly. As soon as you
                create and submit a job listing, it will be visible to job
                seekers.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading15">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse15"
                aria-expanded="false"
                aria-controls="collapse15"
              >
                15. How many jobs can I post in a month?
              </button>
            </h2>
            <div
              id="collapse15"
              className="accordion-collapse collapse"
              aria-labelledby="heading15"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                There is no limit to the number of job postings you can make.
                However, please note that we reserve the right to remove content
                in cases of abuse or misuse of any platform features.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="heading15">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse15"
                aria-expanded="false"
                aria-controls="collapse15"
              >
                16. How can I enhance the diversity and inclusivity of my job
                listings on DEI Jobs?
              </button>
            </h2>
            <div
              id="collapse15"
              className="accordion-collapse collapse"
              aria-labelledby="heading15"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                DEI Jobs provides tools and resources to help you create
                inclusive job listings, and we encourage employers to follow
                best practices for fostering diversity and inclusion.
                <br />
                <br />
                These FAQs provide a comprehensive overview of DEI Jobs and how
                it supports diversity, equity, and inclusivity in the Indian job
                market. If you have further questions or need assistance, please
                feel free to contact our support team.
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</section>

    </>
  );
};

export default FAQpage;