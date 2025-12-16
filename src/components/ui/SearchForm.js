import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import icons from '../../assets/icons/';

const JobSearchForm = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');


  const handleSelect = (suggestion) => {
    setTitle(suggestion.value); // Set the title when a suggestion is selected
    console.log('Selected suggestion:', suggestion);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://deijobs.in/deijobs-api/api/get-filtered-job-list', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobRole: title,
          search_location: location,
          experience: experience,
        }),
      });

      const data = await response.json();
      navigate('/search-results', { state: { results: data.data || [] } });
    } catch (error) {
      console.error('Error fetching job results:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='searchform shadow'>
      <div className='d-flex align-items-center'>
        <div className='col col-md-6 input-outer'>

        </div>
        <div className='col col-md-2'>
          <input type="submit" className='btn btn-primary' value='Search' />
        </div>
      </div>
    </form>
  );
};

export default JobSearchForm;
