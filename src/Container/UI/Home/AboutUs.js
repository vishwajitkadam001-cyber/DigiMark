import React from "react";
import UIBody from "../../../Component/UI/UIBody";
import { FaUsers, FaBolt, FaBullseye, FaTrophy } from "react-icons/fa";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <UIBody
      content={
        <div>
          {/* Hero Section */}
          <section
            className="relative min-h-screen flex items-center justify-center text-white px-6 overflow-hidden"
            style={{
              backgroundImage:
                "url('https://thvnext.bing.com/th/id/OIP.fCIR2aCsQTs3A1hCSBU5xgHaE8?w=256&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm">
              <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black opacity-70"></div>
            </div>
            <div className="relative z-10 max-w-4xl text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                About <span className="text-purple-500">DigitalEdge</span>
              </h1>
              <p className="text-lg md:text-xl mt-4 text-slate-300">
                We're a team of digital marketing innovators who transform
                brands through data-driven strategies, creative excellence, and
                cutting-edge technology.
              </p>
              <div className="flex flex-wrap gap-4 mt-8 justify-center">
                <Link
                  to="/profile"
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-purple-500/40 transition-transform"
                  style={{ border: "1px solid #a78bfa" }}
                >
                  Meet Our Team
                </Link>

                <Link
                  to="/Login"
                  className="px-6 py-3 rounded-lg border border-purple-400 text-purple-400 
             hover:scale-105 hover:shadow-purple-500/40 transition-transform"
                >
                  Our Results
                </Link>
              </div>
            </div>
          </section>

          {/* Our Story Section */}
          <section className="bg-[#0d0f17] text-white py-16 px-6 md:px-20">
  <div className="text-center max-w-3xl mx-auto mb-12">
    <h2 className="text-4xl font-bold text-purple-400">Our Story</h2>
    <p className="mt-4 text-gray-300 leading-relaxed">
      Founded in 2018, we started as a small team with a big vision:
      to democratize digital marketing and help businesses of all
      sizes thrive in the digital landscape. Today, we're proud to be
      a leading digital marketing agency trusted by brands worldwide.
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {/* Stats Card 1 */}
    <div className="bg-[#141826] p-8 rounded-xl text-center shadow-xl 
                    transform transition duration-500 ease-in-out 
                    hover:scale-105 hover:shadow-purple-500/40">
      <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full 
                      bg-gradient-to-r from-purple-500 to-indigo-500">
        <FaUsers className="text-2xl text-white" />
      </div>
      <h3 className="mt-6 text-3xl font-bold text-purple-400">500+</h3>
      <p className="text-gray-400 mt-2">Happy Clients</p>
    </div>

    {/* Stats Card 2 */}
    <div className="bg-[#141826] p-8 rounded-xl text-center shadow-xl 
                    transform transition duration-500 ease-in-out 
                    hover:scale-105 hover:shadow-purple-500/40">
      <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full 
                      bg-gradient-to-r from-purple-500 to-indigo-500">
        <FaBolt className="text-2xl text-white" />
      </div>
      <h3 className="mt-6 text-3xl font-bold text-purple-400">1,200+</h3>
      <p className="text-gray-400 mt-2">Campaigns Launched</p>
    </div>

    {/* Stats Card 3 */}
    <div className="bg-[#141826] p-8 rounded-xl text-center shadow-xl 
                    transform transition duration-500 ease-in-out 
                    hover:scale-105 hover:shadow-purple-500/40">
      <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full 
                      bg-gradient-to-r from-purple-500 to-indigo-500">
        <FaBullseye className="text-2xl text-white" />
      </div>
      <h3 className="mt-6 text-3xl font-bold text-purple-400">94%</h3>
      <p className="text-gray-400 mt-2">Success Rate</p>
    </div>

    {/* Stats Card 4 */}
    <div className="bg-[#141826] p-8 rounded-xl text-center shadow-xl 
                    transform transition duration-500 ease-in-out 
                    hover:scale-105 hover:shadow-purple-500/40">
      <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full 
                      bg-gradient-to-r from-purple-500 to-indigo-500">
        <FaTrophy className="text-2xl text-white" />
      </div>
      <h3 className="mt-6 text-3xl font-bold text-purple-400">15+</h3>
      <p className="text-gray-400 mt-2">Awards Won</p>
    </div>
  </div>
</section>


          {/* Our Core Values Section */}
<section className="bg-gray-900 text-white py-16 px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-4xl md:text-5xl font-extrabold text-purple-400 mb-4 tracking-wide">
      Our Core Values
    </h2>
    <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
      These fundamental principles guide every decision we make and
      every strategy we develop. They're not just words on a wall – 
      they're the foundation of how we do business.
    </p>

    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Client-Centric */}
      <div className="bg-gray-800 rounded-xl p-8 shadow-lg border border-transparent 
                      transition-all duration-500 ease-in-out 
                      hover:scale-105 hover:border-purple-400 
                      hover:shadow-purple-500/50 hover:bg-gradient-to-br hover:from-gray-800 hover:to-gray-700">
        <div className="flex justify-center mb-4">
          <div className="bg-purple-500 p-4 rounded-full shadow-md">
            <svg
              className="h-8 w-8 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
              />
            </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2 text-purple-300 tracking-wide">Client-Centric</h3>
        <p className="text-gray-400 leading-relaxed">
          Your success is our success. We build long-term partnerships
          based on trust and results.
        </p>
      </div>

      {/* Transparency */}
      <div className="bg-gray-800 rounded-xl p-8 shadow-lg border border-transparent 
                      transition-all duration-500 ease-in-out 
                      hover:scale-105 hover:border-purple-400 
                      hover:shadow-purple-500/50 hover:bg-gradient-to-br hover:from-gray-800 hover:to-gray-700">
        <div className="flex justify-center mb-4">
          <div className="bg-purple-500 p-4 rounded-full shadow-md">
            <svg
              className="h-8 w-8 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 12c1.657 0 3-1.567 3-3.5S13.657 5 12 5s-3 1.567-3 3.5S10.343 12 12 12zm0 0v1.5a3 3 0 003 3h0a3 3 0 003-3V12"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 12v5m0 0h3m-3 0H9"
              />
            </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2 text-purple-300 tracking-wide">Transparency</h3>
        <p className="text-gray-400 leading-relaxed">
          Clear communication, honest reporting, and no hidden fees.
          You always know where you stand.
        </p>
      </div>

      {/* Innovation */}
      <div className="bg-gray-800 rounded-xl p-8 shadow-lg border border-transparent 
                      transition-all duration-500 ease-in-out 
                      hover:scale-105 hover:border-purple-400 
                      hover:shadow-purple-500/50 hover:bg-gradient-to-br hover:from-gray-800 hover:to-gray-700">
        <div className="flex justify-center mb-4">
          <div className="bg-purple-500 p-4 rounded-full shadow-md">
            <svg
              className="h-8 w-8 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2a7 7 0 00-7 7c0 2.5 1.5 4.5 3.5 5.5v2.5h7v-2.5C17.5 13.5 19 11.5 19 9a7 7 0 00-7-7z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 21h6"
              />
            </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2 text-purple-300 tracking-wide">Innovation</h3>
        <p className="text-gray-400 leading-relaxed">
          We embrace cutting-edge technologies and creative strategies
          to stay ahead of the curve.
        </p>
      </div>
    </div>
  </div>
</section>

          {/* Call to Action Section */}
          <section className="bg-[#121826] text-white p-10 rounded-xl max-w-4xl w-full mx-auto text-center shadow-lg my-16">
            <h2 className="text-3xl font-bold text-violet-300 mb-4">
              Ready to{" "}
              <span className="text-violet-400">
                Transform Your Digital Presence?
              </span>
            </h2>
            <p className="text-gray-300 mb-8">
              Let's discuss how our expertise and values can drive your business
              forward. We're here to turn your digital marketing challenges into
              growth opportunities.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/register" // 👈 change this path to where you want it to go
                className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md
             hover:scale-105 hover:shadow-purple-500/40 hover:from-violet-400 hover:to-gray-500 transition-transform"
              >
                Start Your Journey
              </Link>

              <Link
                to="/profile" // 👈 change this path to your desired route
                className="border border-violet-400 text-violet-400 font-semibold py-3 px-6 rounded-lg
             hover:scale-105 hover:shadow-purple-500/40 hover:bg-violet-600 hover:text-white transition-transform"
              >
                Schedule a Call
              </Link>
            </div>
          </section>
        </div>
      }
    />
  );
};

export default AboutUs;
