import React, { useState, useEffect } from 'react';
import { useResponsive } from '../../config/responsive';
import Logo from './Logo';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import icons from '../../assets/icons';
import InputWithIcon from '../from/InputWithIcon';
import BackButton from '../ui/BackButton';
import LogoutModal from '../ui/LogoutModal';
import Sidebar from './Sidebar';

const Header = () => {
  const navigate = useNavigate();
  const { isDesktopOrLaptop, isTabletOrMobile } = useResponsive();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [showDiv, setShowDiv] = useState(false);

  const location = useLocation();
  const userId = localStorage.getItem("login_token");
  const employeeId = localStorage.getItem("employeeId");
  const isLoggedIn = localStorage.getItem('login_token');

  const onlyLogoPaths = ['/login', '/verify-mobile','/upload-resume','/create-profile'];
  const onlyLogo = onlyLogoPaths.includes(location.pathname);
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };
const handleLogout = () => {
  localStorage.clear(); // removes all keys
  alert("You have been logged out.");
  window.location.href = "/employer";
};
  return (
    <>
        <header className='header  sticky-top top'>
            <div className='container'>
            <nav className={`navbar ${onlyLogo ? 'justify-content-center' : ''}  ${isTabletOrMobile ? 'justify-content-space-between' : ''}`}>
            {isTabletOrMobile && (
              <>
              {location.pathname === '/' || location.pathname === '/dashboard' ? (
            <>
            <a onClick={toggleSidebar} className={`toggle-btn ${isSidebarOpen ? 'open' : ''}`}>
              <img src={icons['menu.svg']} alt="Menu Icon" />
            </a>
            </>
          ):(
            <a onClick={toggleSidebar} className={`toggle-btn ${isSidebarOpen ? 'open' : ''}`}>
              <img src={icons['menu.svg']} alt="Menu Icon" />
            </a>
          )}
              </>
            )}
                <Logo/>
              {isDesktopOrLaptop && (
                <>
                <div className='d-flex justify-content-end align-items-center'>
                {!onlyLogo && (
                <>
                {employeeId ? (
                  <>
                   <Link to="/search" style={{ textDecoration: "none" }}>
                    <InputWithIcon icon={<img src={icons["search.svg"]}/>}>
                       <input type='search' className='form-control' placeholder='Search Jobs'/>
                    </InputWithIcon>
                  </Link>
                <a className='btn me-2  p-2 px-2' href="/notifications"><img src={icons["bell.svg"]}/></a> 
                <div className="dropdown-center">
                  <button className="btn me-2  p-2 px-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <img src={icons["toogleBlue.svg"]}/> MB
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li><a className='btn me-2  p-2 px-2' href="/employer/profile">Profile</a></li>
                    <li><a className='btn me-2  p-2 px-2' href="#" onClick={handleLogout}>Logout</a></li>                    
                  </ul>
                </div>
                <div className="btn-group">
                  <button className="btn me-2  p-2 px-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <img src={icons["userSolid.svg"]}/>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li><a className='btn me-2  p-2 px-2 d-block' href="/login">Account</a></li>
                    <li><a className='btn me-2  p-2 px-2 d-block' href="/notifications">Notifications</a></li>
                    <li><a className='btn me-2  p-2 px-2 d-block' data-bs-toggle="modal" href="#" data-bs-target="#logoutModal">Logout</a></li>
                  </ul>
                </div>              
                  </>
                ):(
                  <>
                  <div className="justify-content-end">
                  <a className='header_menu me-5' href="https://deijobs.in/">Jobseeker Login</a>
                  <a className='header_menu me-5' href="/contact">Connect with us</a>
                  <a className='header_menu me-5' href="/help">Help</a>
                  </div>
                  </>
                )}

                </>)}
                
                </div>
                {/* {showDiv && 
                  <>
                  <div className="header_search w-100">
                    <JobSearchForm/>
                  </div>
                  </>
                } */}
                </>
              )}
               
              </nav>
            </div>
        </header>
        {isTabletOrMobile && (
        <>
          <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        </>
        )}
        <LogoutModal handleLogout={handleLogout}/>
    </>
  );
};

export default Header;



