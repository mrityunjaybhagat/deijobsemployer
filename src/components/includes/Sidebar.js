import { useLocation, Link,BrowserRouter  } from "react-router-dom";
import { Menu, ChevronRight, UsersRound, User, MenuIcon ,Bell, User2} from "lucide-react";
import CardWithIcon from '../../components/ui/CardWithIcon';
import icons from '../../assets/icons';
import Icon from "@reacticons/bootstrap-icons";


const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const location = useLocation();
  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "house-fill" },
    { path: "/posted-jobs", label: "Job Posts", icon: "person-fill" },
    { path: "/applicants", label: "Applications", icon: "people-fill" },
    { path: "/search", label: "Search", icon: "search" },
    { path: "/invoices", label: "Invoices", icon: "file-earmark-text-fill" },
    { path: "/plans", label: "Plans", icon: "airplane-fill" },
    { path: "/payments", label: "Payments", icon: "credit-card-2-back-fill" },
    { path: "/profile", label: "Profile", icon: "toggles" },
    { path: "/resources", label: "Resources", icon: "lightbulb-fill" },
    { path: "/blog", label: "Blog", icon: "files" },
  ];
  const isLoggedIn = !!localStorage.getItem('employeeId');
  const userId = localStorage.getItem("login_token");
  return (
    <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-content">
        {/* <button onClick={toggleSidebar} className="close-btn">X</button> */}
        {isLoggedIn ? (
            <>
             <ul>
              {menuItems.map((item) => (
                <li key={item.path}
                    className={location.pathname.startsWith(item.path) ? "active" : ""}
                >
                  <Link
                    to={item.path}
                    className={`d-flex align-items-center ${
                      location.pathname === item.path ? "active" : ""
                    }`}
                  >
                    <div className="icn"><Icon name={item.icon} /></div>
                    <div className="menu">{item.label}</div>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="help_widget mt-5 p-3 text-white">
		<div>
			<div className="help_q">
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-question-circle-fill" viewBox="0 0 16 16">
				  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.496 6.033h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286a.237.237 0 0 0 .241.247zm2.325 6.443c.61 0 1.029-.394 1.029-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94 0 .533.425.927 1.01.927z"></path>
				</svg>
			</div>
			<p className="fw-bold mt-2 mb-0">Need help?</p>
			<p className="fs-10">Please check our docs</p>
			<a href="/faq" target="_blank" className="fw-bold fs-11 py-2 px-4 text-black bg-white rounded-5">FAQs</a>
		</div>
</div>
        </>
        ) :(
            <>
            <CardWithIcon
              imageSrc={icons['user']}
              startIcon={<UsersRound />}
              text="Logout"
              endIcon={<ChevronRight />}
              to="/login"
            />
             <CardWithIcon
              imageSrc={icons['user']}
              startIcon={<UsersRound />}
              text="Receipt"
              endIcon={<ChevronRight />}
              to="/receipt"
            />
             <CardWithIcon
              imageSrc={icons['user']}
              startIcon={<UsersRound />}
              text="Terms & Condition"
              endIcon={<ChevronRight />}
              to="/t&c"
            />
            <CardWithIcon
              imageSrc={icons['user']}
              startIcon={<UsersRound />}
              text="Privacy Policy"
              endIcon={<ChevronRight />}
              to="privacy_policy"
            />
            
            </>
        )}
      </div>
    </div>
  );
};
export default Sidebar;


