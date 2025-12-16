import React, { useState, useEffect } from 'react';
import Plans from '../../components/ui/Plans';
import Services from '../../components/ui/Services';
import BannerHome from '../../components/home/Banner';
const HomePage = () => {
  return (
    <>
        <BannerHome/>
        <section>
          <div className='container py-5'>
            <h2 className='text-center mb-4'>Our Plans</h2>
             <Plans/>
          </div>         
        </section>
        <Services/>
    </>
  );
};

export default HomePage;



