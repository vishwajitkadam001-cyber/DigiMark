import React from "react";
// import { IoSearch } from "react-icons/io5";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { RiMenuAddFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { TbLogout } from "react-icons/tb";
function Header() {
  const [open, setOpen] = useState(false);
  const profileMenu = () => {
    setOpen(!open);
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div class="navBar relative  ">
      <header className="  fixed top-0 z-[9999] shadow-sm lg:shadow-none shadow-black flex items-center space-x-6 justify-between px-8 w-full py-8  md:pb-2 lg:pb-0 lg:backdrop-blur-sm backdrop-blur-lg">
        <Link to={"/"} className="logo pt-2 lg:pt-0">
          <span className="text-3xl font-bold tracking-wide text-white">
            DigiMark
          </span>
        </Link>
        <nav className="navMenu absolute left-1/2 -translate-x-1/2 hidden lg:flex gap-10 font-medium items-center text-white">
          <Link to="/" className="py-4 hover:text-blue-400  cursor-pointer">
            Home
          </Link>
          <Link
            to="/about-us"
            className="py-4 hover:text-blue-400 cursor-pointer"
          >
            About Us
          </Link>
          <Link className="py-4 hover:text-blue-400  cursor-pointer flex gap-2 items-center relative group">
            Shop
            <FaChevronDown className="group-hover:rotate-180 transition duration-200 border border-slate-400 p-[3px] group-hover:border-pink-700 rounded-full" />
            <div className="flex-col hidden absolute top-14 group-hover:flex bg-slate-950 rounded-lg text-white p-3">
              <Link
                to="/kits"
                className="hover:bg-slate-800 border-l-2 hover:border-l-blue-700 ps-3 pe-20 py-2.5 rounded transition-all duration-200"
              >
                Kits
              </Link>
              <Link
                to="/products"
                className="hover:bg-slate-800 border-l-2 hover:border-l-blue-700 ps-3 pe-20 py-2.5 rounded transition-all duration-200"
              >
                Accessories
              </Link>
              <Link
                to="/courses"
                className="hover:bg-slate-800 border-l-2 hover:border-l-blue-700 ps-3 pe-20 py-2.5 rounded transition-all duration-200"
              >
                Courses
              </Link>
            </div>
          </Link>
          <Link
            to="/contact"
            className="py-4 hover:text-blue-400  cursor-pointer"
          >
            Contact
          </Link>
        </nav>    


        

        <div className="flex items-center ">
          
            
          <div className="relative">
            <button
              className="text-white font-medium pt-3  md:pt-0 lg:pt-0 pl-5 lg:pl-5 mr-10 lg:mr-0 md:mr-9 px-0 md:pr-2 lg:pr-0 border-slate-700 border-r-0 md:border-r-2 lg:border-r-0 flex items-center gap-1 line-clamp-1"
              onClick={profileMenu}
            >
              vishwajit kadam .
              <FaChevronDown
                className={`transition duration-200 p-[2px] w-[30px] ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            {open && (
              <div className="flex-col text-sm absolute top-16 lg:top-10 md:top-12 bg-slate-700 text-white border  border-slate-600 z-50 font-semibold w-full after:h-[11px] after:absolute after:w-[11px] after:rotate-45 after:bg-slate-700 after:-top-1.5 after:right-10 lg:after:right-3 md:after:right-12 after:-z-50">
                <Link
                  to={"/profile"}
                  className=" flex items-center gap-2 hover:bg-slate-600 border border-b-1 hover:border-slate-200 border-l-[3px] border-l-transparent hover:border-l-blue-500 border-r-0 border-t-0 border-slate-400  ps-4  pe-4 md:pe-0 lg:pe-20 py-2.5 transition-all duration-200"
                >
                  <FaUser className="font-medium mr-1.5" /> Profile
                </Link>
                <Link
                  to={"/login"}
                  className="flex items-center gap-2 hover:bg-slate-600 border border-b-0 hover:border-slate-200 border-l-[3px] border-l-transparent hover:border-l-blue-500 border-r-0 border-t-0 border-slate-400  ps-4  pe-4 md:pe-0 lg:pe-20 py-2.5 transition-all duration-200"
                >
                  <TbLogout className="font-medius text-xl" /> Log Out
                </Link>
              </div>
            )}
          </div>
          {/* <Link to="/login" className='text-white font-medium pt-3 md:pt-0 lg:pt-0 pl-4 mr-7 lg:mr-0 md:mr-0 pr-3 border-slate-700 border-r-2 md:border-r-0 lg:border-r-0' >LOGIN</Link> */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <IoClose className="text-white text-3xl fixed top-6 md:top-3.5 right-3 z-50 border-slate-700 pl-2 border-l-2 md:border-l-0 lg:border-l-0 w-9" />
              ) : (
                <span className="text-white text-xl fixed top-6 md:top-3.5 right-3 z-50 flex items-center gap-2 ">
                  {" "}
                  <RiMenuAddFill className="text-3xl border-slate-700 pl-2 border-l-2 md:border-l-0 lg:border-l-0 w-9" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div
          className=" flex flex-col md:items-center fixed top-0 right-0 w-full backdrop-blur-sm h-full z-[999] border-t-slate-600 mt-[77px] md:mt-[55px] lg:pt-[100px] border-t border-gray-200 shadow-md pl-10 pt-7  text-white font-medium"
          style={{ backgroundColor: "#000000db" }}
        >
          {/* {navlist.map((link) => (
                            <Link to={link.link} key={link.href} className="block hover:text-sky-600 transition mb-5 text-xl" onClick={()=> setIsMenuOpen(false)}>{link.label}</Link>
                        ))} */}
          <Link to={"/"} class="py-3 hover:text-pink-700 cursor-pointer">
            Home
          </Link>
          <Link
            to={"#"}
            class="py-3 hover:text-pink-700 cursor-pointer flex flex-col md:items-center gap-2 group"
          >
            <span className="flex gap-3 items-center">
              Shop{" "}
              <FaChevronDown className="group-hover:rotate-180 transition duration-200 border border-slate-400 group-hover:border-pink-700 p-[3px] rounded-full" />
            </span>
            <div className="group-hover:flex-col md:items-center group-hover:flex hidden bg-slate-950 rounded-lg text-white p-3 w-fit ">
              <Link
                to={"/kits"}
                className="hover:bg-slate-800 border border-transparent border-l-2 hover:text-pink-700 hover:border-l-white hover:border-l-2 ps-3 pe-20 md:px-10 md:w-full md:text-center py-2.5 rounded transition-all  duration-200"
              >
                Kits
              </Link>
              <Link
                to={"/products"}
                className="hover:bg-slate-800 border border-transparent border-l-2 hover:text-pink-700 hover:border-l-white hover:border-l-2 ps-3 pe-20 md:px-10 md:w-full md:text-center py-2.5 rounded transition-all  duration-200"
              >
                Accessories
              </Link>
              <Link
                to={"/courses"}
                className="hover:bg-slate-800 border border-transparent border-l-2 hover:border-l-pink-700 hover:border-l-2 ps-3 pe-20 py-2.5 rounded transition-all duration-200"
              >
                Courses
              </Link>
            </div>
          </Link>
          <Link
            to={"/products"}
            class="py-3 hover:text-blue-700 cursor-pointer"
          >
            Features
          </Link>
          <Link to={"#"} class="py-3 hover:text-pink-700 cursor-pointer">
            Contact
          </Link>
        </div>
      )}
    </div>
  );
}

export default Header;
