import React, { useState, useEffect } from 'react';
import DashboardTemplate from './dashboard_template';
import Plans from '../../components/ui/Plans';
const PlansPage = () => {
  return (
    <>
      <DashboardTemplate>
        <div className='row'>
        <div className='col-12 big_card job_details_box job_desc_view'>
            <h3 className="text-center mb-4 txt-primary fw-semibold mb-4">Our Palns</h3>
            <Plans/>
        </div>
        </div>
      </DashboardTemplate>
    </>
  );
};

export default PlansPage;



