import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="bg-[#030a1a] text-white py-6  ">
      {/* Newsletter subscription */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">
          Stay Updated with Digital Marketing Trends
        </h2>
        <p className="text-gray-300 mb-6 text-sm md:text-base">
          Get the latest insights, tips, and strategies delivered to your inbox
          weekly
        </p>
        <form className="flex justify-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-4 py-2 rounded-l-md bg-[#101627] placeholder-gray-400 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-white text-[#030a1a] px-5 rounded-r-md font-semibold hover:opacity-90 transition"
          >
            Subscribe →
          </button>
        </form>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-gray-300 text-sm md:text-base">
        {/* Left brand and about */}
        <div className="space-y-4">
          <div className="space-y-2">
            {/* Heading */}
           <Link to={"/about-us"} className="inline-block">
  <h2 className="text-2xl font-bold text-white">DigiMark</h2>
</Link>

            {/* Gradient Bar */}
            <div
              className="h-1 w-28 rounded-md"
              style={{
                background: "linear-gradient(to right, #4f8ef7, #4f8ef7)",
              }}
            />
          </div>

          <p>
            We're passionate about helping businesses grow through innovative
            digital marketing strategies. Your success is our mission.
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              aria-label="Facebook"
              className="p-2 rounded bg-gray-800 hover:bg-gray-700"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="p-2 rounded bg-gray-800 hover:bg-gray-700"
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="p-2 rounded bg-gray-800 hover:bg-gray-700"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="p-2 rounded bg-gray-800 hover:bg-gray-700"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Services */}
        <div className="space-y-3">
          <h3 className="font-semibold text-white">Services</h3>
          <ul className="space-y-2">
            <li>SEO Optimization</li>
            <li>Social Media Marketing</li>
            <li>Email Marketing</li>
            <li>PPC Advertising</li>
            <li>Content Marketing</li>
            <li>Analytics & Reporting</li>
          </ul>
        </div>

        {/* Company */}
        <div className="space-y-3">
          <h3 className="font-semibold text-white">Company</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Our Team</li>
            <li>Careers</li>
            <li>PortFolio</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div className="space-y-3">
          <h3 className="font-semibold text-white">Resources</h3>
          <ul className="space-y-2">
            <li>Marketing Guide</li>
            <li>Industry Reports</li>
            <li>Templates</li>
            <li>Webinars</li>
            <li>Help Center</li>
            <li>API Documentation</li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright and policies */}
      <div className="max-w-9xl mx-auto px-10 mt-12 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between text-gray-500 text-xs md:text-sm">
        <p>© 2025 DigiMark. All rights reserved.</p>
        <div className="space-x-4 mt-3 md:mt-0">
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>
          <a href="#" className="hover:underline">
            Terms of Service
          </a>
          <a href="#" className="hover:underline">
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
