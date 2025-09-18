import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LuLayoutDashboard } from "react-icons/lu";
import { HiOutlineUser } from "react-icons/hi2";
import { IoSettingsOutline, IoLogOutOutline } from "react-icons/io5";
import { AiFillProduct } from "react-icons/ai";
import { CiSquareChevLeft, CiSquareChevRight } from "react-icons/ci";
import { RiCloseFill } from "react-icons/ri";
import { CgMenuRound } from "react-icons/cg";
import { UiRoutes } from "../../Routes/UiRoutes";

const Sidebar = ({
  isMobileOpen,
  isDesktopCollapsed,
  toggleMobile,
  toggleDesktop,
  closeMobile,
}) => {
  const location = useLocation();

  const itemCls = (active) =>
    `flex items-center px-5 py-3 text-gray-300 relative group transition-colors duration-200 ease-in-out
     hover:bg-blue-900 hover:text-white
     ${isDesktopCollapsed ? "md:justify-center" : ""}
     ${active ? "bg-blue-900 text-white" : ""}`;

  const labelCls = `group-hover:font-normal ${
    isDesktopCollapsed ? "md:hidden" : ""
  }`;

  return (
    <aside
      className={`
        fixed top-0 left-0 h-screen bg-black text-white z-50
        transition-[transform,width] duration-300 ease-in-out
        w-64 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        ${isDesktopCollapsed ? "md:w-24" : "md:w-64"}
      `}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between bg-slate-700 h-16 px-4">
        <Link to="/dashboard" className="text-3xl font-bold">
          <span className="hidden md:inline">
            {isDesktopCollapsed ? "D" : "DigiMark"}
          </span>
          <span className="md:hidden">DigiMark</span>
        </Link>

        {/* Desktop collapse chevrons */}
        <button
          onClick={toggleDesktop}
          className="hidden md:flex text-white"
          aria-label="Toggle sidebar width"
        >
          {isDesktopCollapsed ? (
            <CiSquareChevRight size={28} />
          ) : (
            <CiSquareChevLeft size={28} />
          )}
        </button>

        {/* Mobile close button */}
        <button
          onClick={toggleMobile}
          className="md:hidden text-white"
          aria-label="Close mobile sidebar"
        >
          <RiCloseFill
            size={26}
            className="border border-slate-200 p-1 rounded"
          />
        </button>
      </div>

      {/* Nav */}
      <nav className={`py-5 ${isDesktopCollapsed ? "md:space-y-2" : ""}`}>
        <Link
          to="/dashboard"
          className={itemCls(location.pathname === "/dashboard")}
        >
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <LuLayoutDashboard size={20} />
          </span>
          <span className={labelCls}>Dashboard</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Dashboard
            </span>
          )}
        </Link>

        <Link to="/users" className={itemCls(location.pathname === "/users")}>
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <HiOutlineUser size={20} />
          </span>
          <span className={labelCls}>Users</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Users
            </span>
          )}
        </Link>

        <Link
          to="/users-services"
          className={itemCls(location.pathname === "/users-services")}
        >
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <HiOutlineUser size={20} />
          </span>
          <span className={labelCls}>Services</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Services
            </span>
          )}
        </Link>

        <Link
          to="/kit-list"
          className={itemCls(location.pathname === "/kit-list")}
        >
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <AiFillProduct size={20} />
          </span>
          <span className={labelCls}>Kits</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Kits
            </span>
          )}
        </Link>

        <Link to="#" className={itemCls(false)}>
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <CgMenuRound size={20} />
          </span>
          <span className={labelCls}>Master</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Master
            </span>
          )}
        </Link>

        <Link to="/forms" className={itemCls(location.pathname === "/forms")}>
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <AiFillProduct size={20} />
          </span>
          <span className={labelCls}>Forms</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Forms
            </span>
          )}
        </Link>

        <Link
          to={UiRoutes.business.add}
          className={itemCls(location.pathname === "/addBusiness")}
        >
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <AiFillProduct size={20} />
          </span>
          <span className={labelCls}>Add Business</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Add Business
            </span>
          )}
        </Link>

        <Link
          to="/settings"
          className={itemCls(location.pathname === "/settings")}
        >
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <IoSettingsOutline size={20} />
          </span>
          <span className={labelCls}>Settings</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Settings
            </span>
          )}
        </Link>

        <Link to="/login" className={itemCls(location.pathname === "/login")}>
          <span className={`mr-4 ${isDesktopCollapsed ? "md:mr-0" : ""}`}>
            <IoLogOutOutline size={20} />
          </span>
          <span className={labelCls}>Logout</span>
          {isDesktopCollapsed && (
            <span className="absolute left-full pr-10 text-left rounded-r-full bg-gray-800 py-2.5 hidden group-hover:flex group-hover:bg-blue-900 whitespace-nowrap z-10">
              Logout
            </span>
          )}
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
