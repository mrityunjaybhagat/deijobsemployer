import { Import } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import img from '../../assets/images/new_letter_img.png'
const NewsletterForm = () => {
  return (
    <>
        <div className="card newsletter">
            <div className="d-flex">
                <div className="newsl_text">
                <h2>Subscribe to Our Newsletter</h2>
                <p>
                    For IDF Charter Members Driving Change Your exclusive DEI update
                    starts here.
                </p>
                <form className="newsletter_form">
                    <div className="">
                    <input type="text" className="form-control" />
                    <button className="btn btn-primary">Submit Now</button>
                    </div>
                </form>
                </div>
                <div className="newl_img">
                <img src={img} alt="" />
                </div>
            </div>
        </div>
    </>
  );
};

export default NewsletterForm;