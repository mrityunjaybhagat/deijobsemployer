import React, { useState, useEffect } from 'react';
import "../../assets/css/blog.css"; 
import CategorySection from './CategorySection';
import NewsletterForm from '../../components/ui/NewsletterForm';
import AdBanner from '../../components/ui/AdBanner'
const categories = [
  { id: 550, name: "Featured Post", link: "https://deijobs.in/blog/resource-category/featured-post/" },
  { id: 563, name: "DEI & Workplace Culture", link: "https://deijobs.in/blog/resource-category/dei-workplace-culture/" },
  { id: 565, name: "Compliance & HR Policies", link: "https://deijobs.in/blog/resource-category/compliance-hr-policies/" },
  { id: 566, name: "Employer Community & Engagement", link: "https://deijobs.in/blog/resource-category/employer-community-engagement/" },
];

const EmployerBlog = () => {
  const [posts, setPosts] = useState({});
  const [loading, setLoading] = useState({});
  const [pages, setPages] = useState({});

  return (
    <>
<section className="blog content p-0">
  <div className="banner blog_banner">
    <div className="container">
      <div className="banner_txt">
        <div className="col-md-12 col-sm-12">
          <h2>
            Empowering Inclusive Hiring<span>One Insight at a Time</span>
          </h2>
          <p>
            Explore thought leadership, DEI recruitment trends, compliance tips,
            and success strategies.
          </p>
        </div>
        <div classname="col-md-4 col-sm-12">
          <img src="" at="" />
        </div>
      </div>
    </div>
  </div>

  <div className="container">
    <div className="row">
      <div className="col-md-12">
        <ul className="nav-items_ blog_menu d-flex">
          <li>
            <a href="https://deijobs.in/blog/resource-category/compliance-hr-policies/">
              Compliance &amp; HR Policies
            </a>
          </li>
          <li>
            <a href="https://deijobs.in/blog/resource-category/dei-workplace-culture/">
              DEI &amp; Workplace Culture
            </a>
          </li>
          <li>
            <a href="https://deijobs.in/blog/resource-category/employer-community-engagement/">
              Community &amp; Engagement
            </a>
          </li>
          <li>
            <a href="https://deijobs.in/blog/resource-category/employer-tools-downloads/">
              Tools &amp; Downloads
            </a>
          </li>
          <li>
            <a href="https://deijobs.in/blog/resource-category/hiring-recruitment/">
              Hiring &amp; Recruitment
            </a>
          </li>
          <li>
            <a href="https://deijobs.in/blog/resource-category/news-updates/">
              News &amp; Updates
            </a>
          </li>
          <li>
            <a href="https://deijobs.in/blog/resource-category/success-stories/">
              Success Stories
            </a>
          </li>
        </ul>
      </div>
    </div>
    {categories.map((cat, index) => (
      <React.Fragment key={cat.id}>
        <CategorySection
          categoryId={cat.id}
          tagId={null} // or your tag ID if needed
          postLimit={3} // optional
          categoryLink={cat.link}
        />

        {/* After 2nd section → show newsletter form */}
        {index === 1 && <NewsletterForm />}

        {/* After 3rd or 4th section → show ad */}
        {(index === 3 || index === 4) && <AdBanner />}
      </React.Fragment>
    ))}

    {/* */}
  </div>
</section>

    </>
  );
};

export default EmployerBlog;