import React, { useState,useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBars,
  FaTimes,
  FaUser,
  FaBell,
  FaQrcode,
  FaStore,
  FaEnvelope,
  FaTachometerAlt,
  FaChartLine,
  FaShareAlt,
  FaTicketAlt,
  FaComments,
  FaHistory,
  FaCreditCard,
  FaCog,
  FaUsers,
  FaBolt, } from "react-icons/fa";
import Cookies from "js-cookie";
import { getCurrentUser } from '../api/signin';
import { VITE_BACKEND_URL } from "../apiConfig";

const ShopkeeperDashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getCurrentUser();
        setUserDetails(user);
        console.log("User role:", user.role);
        setRole(user.role)
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    
    fetchUser();
  }, []);

  const goToLoyalty = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${VITE_BACKEND_URL}/api/auth/generate-transfer-token`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to generate transfer token");
      }

      const data = await res.json();
      const transferToken = data.transferToken;

      const targetUrl = `${import.meta.env.VITE_LOYALTY_FRONTEND_URL}/sso-login?token=${transferToken}`;
      window.location.href = targetUrl;

    } catch (err) {
      console.error(err);
      alert(err.message || "Unable to switch to Loyalty");
    }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // localStorage.removeItem('role');
    setUserDetails(null);
    navigate('/signin');
  };

 const navItems = userDetails  ? [
  // {
  //   to: "/shopkeeper/dashboard",
  //   label: "Dashboard",
  //   roles: ["SHOPKEEPER", "SHOP_EMPLOYEE", "USER"],
  // },
  {
    to:
      userDetails.role === "USER"
        ? "/shopkeeper/referrerdashboard"
        : "/shopkeeper/dashboard",
    label: "Dashboard",
    icon: <FaTachometerAlt />,
    roles: ["SHOPKEEPER", "USER"],
  },
  //  {
  //   to: "/shopkeeper/referredcustomerdashboard",
  //   label: "Referred Dashboard",
  //   roles: ["USER"],
  // },
  {
    to: "/shopkeeper/shopkeeperownerdashboard",
    label: "Referral Dashboard",
    icon: <FaChartLine />,
    roles: ["SHOPKEEPER"],
    appCondition: "Referral",
  },
  {
    to: "/shopkeeper/referral-codes",
    label: "Referral Codes",
    icon: <FaShareAlt />,
    roles: ["SHOPKEEPER"],
    appCondition: "Referral",
  },
  {
    to: "/shopkeeper/coupon-codes",
    label: "Coupon Codes",
    icon: <FaTicketAlt />,
    roles: ["SHOPKEEPER"],
    appCondition: "Coupon",
  },
  {
    to: "/shopkeeper/interaction-panel",
    label: "Interaction Panel",
    icon: <FaComments />,
    roles: ["SHOPKEEPER", "SHOP_EMPLOYEE"],
  },
  {
    to: "/shopkeeper/inactive-shops",
    label: "Work History",
    icon: <FaHistory />,
    roles: ["SHOP_EMPLOYEE"],
  },
  {
    to: "/shopkeeper/shop",
    label: "Shop",
    icon: <FaStore />,
    roles: ["USER"], // excluded from SHOPKEEPER
  },
  // {
  //   to: "/shopkeeper/transaction",
  //   label: "Transaction",
  //   roles: ["SHOPKEEPER"],
  // },
  {
    to: "/shopkeeper/subscription",
    label: "Subscription",
    icon: <FaCreditCard />,
    roles: ["SHOPKEEPER"],
  },
  // {
  //   to: "/shopkeeper/analytics",
  //   label: "Analytics",
  //   roles: ["SHOPKEEPER"],
  // },
  {
    to: "/shopkeeper/settings",
    label: "Settings",
    icon: <FaCog />,
    roles: ["SHOPKEEPER"],
  },
  {
    to: "/shopkeeper/employee",
    label: "Employee",
    icon: <FaUsers />,
    roles: ["SHOPKEEPER"], // excluded from USER
  },
  {
    to: "/shopkeeper/join-customer",
    label: "Join Customer",
    icon: <FaQrcode />,
    roles: ["SHOPKEEPER"],
  },
  {
    to: "/contact",
    label: "Contact Us",
    icon: <FaEnvelope />,       
    roles: ["SHOPKEEPER", "SHOP_EMPLOYEE", "USER"], 
  },
]
: [];



  const filteredNavItems = navItems.filter(item => {
    if (!item.roles) return true; // visible to all if roles not defined
    // return item.roles.includes(userDetails?.role); // only show if role matches
    // return item.roles.includes(userDetails?.role); // only show if role matches
    if (!userDetails) return false;

  //  check role
  const roleMatch = item.roles.includes(userDetails.role);

  // if subscription = "no", show all
  if (userDetails.subscription === "no") return roleMatch;

  //  if subscription = "yes", filter by application_name
   if (item.appCondition) {
    const apps = Array.isArray(userDetails.application_name)
      ? userDetails.application_name
      : [userDetails.application_name]; // fallback if it's a string

    return roleMatch && apps.includes(item.appCondition);
  }

  return roleMatch;
  });

  return (
    <div className="flex min-h-screen bg-gray-100 relative">
      {/* Overlay to close sidebar when clicked outside */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={closeSidebar}></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-blue-900 text-white transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out shadow-lg rounded-r-lg`}
      >
        <button
          onClick={closeSidebar}
          className="p-3 w-full text-center bg-blue-800 hover:bg-blue-700"
        >
          <FaTimes className="text-xl mx-auto" />
        </button>
        {/* <nav className="mt-4 space-y-2 px-4">
          {[ 
            { to: "/shopkeeper/dashboard", label: "Dashboard" },
            { to: "/shopkeeper/referral-codes", label: "Referral Codes" },
            { to: "/shopkeeper/coupon-codes", label: "Coupon Codes" },
            { to: "/shopkeeper/interaction-panel", label: "Interaction Panel", icon: <FaQrcode /> },
            { to: "/shopkeeper/shop", label: "Shop", icon: <FaStore /> },
            { to: "/shopkeeper/transaction", label: "Transaction" },
            { to: "/shopkeeper/subscription", label: "Subscription" },
            { to: "/shopkeeper/analytics", label: "Analytics" },
            { to: "/shopkeeper/settings", label: "Settings" },
            { to: "/shopkeeper/employee", label: "Employee" },

      ].map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center space-x-2 py-2 px-4 rounded-md hover:bg-blue-700 transition
           ${isActive ? "bg-blue-600" : ""}`
          }
          onClick={closeSidebar}
        >
          {icon && <span className="text-xl">{icon}</span>}
          <span>{label}</span>
        </NavLink>
      ))}
    </nav> */}
    <nav className="mt-4 space-y-2 px-4">
          {filteredNavItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center space-x-2 py-2 px-4 rounded-md hover:bg-blue-700 transition ${
                  isActive ? "bg-blue-600" : ""
                }`
              }
              onClick={closeSidebar}
            >
              {icon && <span className="text-xl">{icon}</span>}
              <span>{label}</span>
            </NavLink>
          ))}

          {userDetails?.application_name &&
            (Array.isArray(userDetails.application_name)
              ? userDetails.application_name
              : [userDetails.application_name]
            )
              .map((a) => a.toLowerCase())
              .includes("loyalty") && (
              <button
                onClick={goToLoyalty}
                className="flex items-center space-x-2 py-2 px-4 rounded-md hover:bg-blue-600 transition w-full text-left mt-4 border-t border-blue-700 pt-1"
              >
                <span className="text-xl">⚡</span>
                <span>Switch to Loyalty</span>
              </button>
            )}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between bg-white shadow px-4 py-2">
          <button onClick={toggleSidebar} className="text-blue-800 text-xl">
            <FaBars />
          </button>
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative group">
              <button className="text-blue-800 text-lg focus:outline-none">
                <FaBell />
              </button>
              <div className="hidden group-hover:block absolute top-full right-0 w-40 bg-white shadow-lg border rounded-md p-2">
                <p className="text-sm">No new notifications</p>
              </div>
            </div>
            {/* User Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 focus:outline-none">
                <FaUser className="text-blue-800" />
                <span className="hidden lg:inline">{userDetails?.name ? userDetails.name : "Username"}</span>
              </button>
              <div className="hidden group-hover:block absolute top-full right-0 w-40 bg-white shadow-lg border rounded-md p-2">
                {/* <NavLink to="/profile" className="block py-1 px-2 text-sm hover:bg-gray-100">
                  <FaUser className="inline mr-2" /> Profile
                </NavLink>
                <NavLink to="/settings" className="block py-1 px-2 text-sm hover:bg-gray-100">
                  <FaCog className="inline mr-2" /> Settings
                </NavLink> */}
                <button onClick={handleLogout} className="block py-1 px-2 text-sm hover:bg-gray-100 w-full text-left">
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default ShopkeeperDashboardLayout;