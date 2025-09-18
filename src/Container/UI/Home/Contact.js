// src/Pages/Contact.js

import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import UIBody from "../../../Component/UI/UIBody";

const Contact = () => {
  return (
    <UIBody
      content={
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white pt-24">
          <div className="container mx-auto px-6">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-xl mb-20 transform transition duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                alt="Digital Marketing"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 p-12 md:p-20 text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                  Elevate Your Business with{" "} <br/>
                  <span className="text-blue-500">Digital Marketing</span>
                </h1>
                <p className="text-lg text-slate-300 max-w-2xl mb-8">
                  We craft strategies that grow your audience, boost engagement,
                  and convert visitors into loyal customers.
                </p>
                {/* Updated Button */}
                <a href="#contact">
                  <button
                    className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md
                    hover:scale-105 hover:shadow-purple-500/40 hover:from-violet-400 hover:to-gray-500 transition-transform"
                  >
                    Get Started
                  </button>
                </a>
              </div>
            </div>

            {/* Service Cards */}
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {[
                {
                  title: "SEO Optimization",
                  desc: "Boost your website ranking and visibility with tailored SEO strategies.",
                },
                {
                  title: "Social Media",
                  desc: "Grow your audience with engaging content and campaigns.",
                },
                {
                  title: "Content Marketing",
                  desc: "Deliver impactful content that connects with your audience.",
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/60 rounded-2xl p-8 shadow-lg text-center cursor-pointer relative overflow-hidden transform transition duration-500 hover:scale-105 active:scale-95 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] border border-slate-700 hover:border-blue-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-pink-600/10 to-purple-600/10 opacity-0 hover:opacity-100 transition duration-500 rounded-2xl"></div>
                  <h3 className="text-2xl font-semibold mb-4 text-blue-400 relative z-10">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 relative z-10">{service.desc}</p>
                </div>
              ))}
            </div>

            {/* Contact Section */}
            <div id="contact" className="px-6 py-16">
              {/* Header */}
              <div className="text-center mb-12">
                <h3 className="text-4xl md:text-4xl font-bold mb-3">
                  Contact Us<span className="text-slate-600">.</span>
                </h3>
                <div className="h-1 w-32 bg-gradient-to-r from-slate-500 to-slate-400 mx-auto rounded-full"></div>
                <p className="text-slate-400 mt-4 text-lg">
                  We’ll get back to you as soon as possible. Let’s connect!
                </p>
              </div>

              {/* Contact Info + Form */}
              <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Left - Info */}
                <div className="bg-slate-800/60 rounded-2xl p-8 shadow-lg relative overflow-hidden border border-slate-700 transform transition duration-500 hover:scale-105 active:scale-95 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 opacity-0 hover:opacity-100 transition duration-500 rounded-2xl"></div>

                  <h3 className="text-2xl font-semibold mb-6 relative z-10">
                    Get in Touch
                  </h3>

                  <div className="mb-6 relative z-10">
                    <h4 className="text-lg text-blue-500 font-semibold mb-2">
                      Address
                    </h4>
                    <p className="text-slate-300">
                      Office no 204 Shree Ganesh Galaxy, Alandi Road, <br />
                      Wadmukhwadi, Pune. PinCode - 411081
                    </p>
                  </div>

                  <div className="mb-6 relative z-10">
                    <h4 className="text-lg text-blue-500 font-semibold mb-2">
                      Contact
                    </h4>
                    <div className="flex flex-col gap-2 text-slate-300">
                      <a href="tel:+919860491861" className="hover:text-white">
                        +91-9860491861
                      </a>
                      <a href="tel:+919834143101" className="hover:text-white">
                        +91-9834143101
                      </a>
                      <a
                        href="mailto:robotics@sysinsightsolutions.com"
                        className="hover:text-white"
                      >
                        DigiMark@sysinsightsolutions.com
                      </a>
                    </div>
                  </div>

                  <div className="flex space-x-4 text-lg relative z-10">
                    <a href="#">
                      <FaFacebookF className="text-gray-400 hover:text-white cursor-pointer hover:scale-110 transition" />
                    </a>
                    <a href="#">
                      <FaLinkedinIn className="text-gray-400 hover:text-white cursor-pointer hover:scale-110 transition" />
                    </a>
                    <a href="#">
                      <FaInstagram className="text-gray-400 hover:text-white cursor-pointer hover:scale-110 transition" />
                    </a>
                    <a href="#">
                      <FaXTwitter className="text-gray-400 hover:text-white cursor-pointer hover:scale-110 transition" />
                    </a>
                  </div>
                </div>

                {/* Right - Form */}
                <div className="bg-slate-800/60 rounded-2xl p-8 shadow-lg relative overflow-hidden border border-slate-700 transform transition duration-500 hover:scale-105 active:scale-95 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600/10 via-blue-600/10 to-purple-600/10 opacity-0 hover:opacity-100 transition duration-500 rounded-2xl"></div>

                  <h3 className="text-2xl font-semibold mb-6 text-center relative z-10">
                    Need Help?
                  </h3>
                  <form className="space-y-6 relative z-10">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm">First Name</label>
                        <input
                          type="text"
                          placeholder="Enter First Name"
                          className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-500 px-2 py-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm">Last Name</label>
                        <input
                          type="text"
                          placeholder="Enter Last Name"
                          className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-500 px-2 py-2 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm">Email ID</label>
                      <input
                        type="email"
                        placeholder="Enter Email"
                        className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-400 px-2 py-2 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm">Mobile No.</label>
                        <input
                          type="text"
                          placeholder="Enter Mobile No."
                          className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-500 px-2 py-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm">Product</label>
                        <select className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-500 px-2 py-2 outline-none">
                          <option>Select Product</option>
                          <option>Robotics Kit</option>
                          <option>Learning Kit</option>
                          <option>Software Tool</option>
                          <option>Accessories</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm">Quantity</label>
                        <input
                          type="number"
                          min="1"
                          placeholder="Enter Quantity"
                          className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-500 px-2 py-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm">Preferred Contact</label>
                        <select className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-blue-500 px-2 py-2 outline-none">
                          <option>Select Method</option>
                          <option>Email</option>
                          <option>Phone</option>
                          <option>WhatsApp</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm">Inquiry Details</label>
                      <textarea
                        rows={3}
                        placeholder="Write your product query here..."
                        className="w-full mt-1 bg-transparent border-b border-slate-600 focus:border-pink-500 px-2 py-2 outline-none"
                      ></textarea>
                    </div>

                    {/* Updated Button */}
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md
                      hover:scale-105 hover:shadow-purple-500/40 hover:from-violet-400 hover:to-gray-500 transition-transform w-full"
                    >
                      Submit Inquiry
                    </button>
                  </form>
                </div>
              </div>

              {/* Google Map */}
              <div className="mt-16 rounded-2xl overflow-hidden shadow-lg border border-slate-800 transform transition duration-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.345101759912!2d73.87726587410314!3d18.648503665256026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7c849a5d491%3A0x572e5adf0bb7e62d!2sShree%20Ganesh%20Galaxy!5e0!3m2!1sen!2sin!4v1687770837234!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sysinsight Solution"
                  style={{ border: "0px" }}
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      }
    />
  );
};

export default Contact;
