import UIBody from "../../../Component/UI/UIBody";
import { Link } from "react-router-dom";
import { FaLinkedinIn,  FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6"

function ProfileDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0f19] via-[#111827] to-[#1f2937] text-white font-sans p-6">
      <div className="max-w-6xl mx-auto py-28 space-y-10">
        {/* Profile Header */}
        <div
          className="bg-[#141827] rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6 
                        shadow-lg border border-[#1a1f2e] 
                        transform transition-all duration-500 hover:scale-[1.03] 
                        hover:rotate-1 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:border-blue-500 cursor-pointer"
        >
          {/* Avatar */}
          <img
            src=""
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-slate-500 shadow-[0_0_20px_rgba(168,85,247,0.6)]"
          />

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-slate-400 to-blue-400 bg-clip-text text-transparent">
              vishwajit kadam
            </h1>
            <p className="text-slate-400 font-medium">
              Senior Digital Marketing Strategist
            </p>
            <p className="mt-2 text-gray-400 max-w-2xl leading-relaxed">
              Experienced digital marketing professional with 8+ years of
              expertise in driving growth through data-driven strategies,
              multi-channel campaigns, and conversion optimization.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                "Google Ads Certified",
                "Facebook Blueprint",
                "HubSpot Certified",
              ].map((badge, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-gradient-to-r from-blue-500/40 to-slate-700/40 text-sm rounded-lg border border-purple-400/40 hover:border-purple-300 transition"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Location */}
            <div className="mt-2 text-sm text-gray-400">
              📍 San Francisco, CA
            </div>
          </div>

          {/* Contact Buttons */}
          <div className="flex gap-3 items-center">
            <Link
              to="/contact"
              className="inline-flex items-center bg-gradient-to-r from-blue-400 via-slate-500 to-slate-400 px-4 py-2 rounded-lg font-medium 
                         shadow-md hover:scale-110 hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] transition"
            >
              <MdEmail className="inline mr-2" /> Contact
            </Link>

            <div className="flex gap-2 text-lg">
              {[
                { icon: <FaLinkedinIn />, link: "https://linkedin.com" },
                 { icon: <FaXTwitter />, link: "https://twitter.com/yourprofile" },
                { icon: <FaInstagram />, link: "https://instagram.com" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  className="bg-[#1a1f2e] p-2 rounded hover:bg-gradient-to-r hover:from-blue-500 hover:to-slate-600 
                              transition shadow hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              title: "Total Campaigns",
              value: "247",
              change: "+12%",
              icon: "📦",
            },
            {
              title: "Conversion Rate",
              value: "8.4%",
              change: "+2.1%",
              icon: "📈",
            },
            { title: "Total Reach", value: "2.3M", change: "+18%", icon: "👥" },
            {
              title: "Engagement",
              value: "12.7%",
              change: "+5.2%",
              icon: "👁️",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-[#141827] p-6 rounded-2xl border border-[#1a1f2e] shadow-lg 
                         transform transition-all duration-500 ease-in-out 
                         hover:scale-105 hover:rotate-1 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] 
                         hover:border-blue-500 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <p className="text-gray-400 font-medium tracking-wide">
                  {stat.title}
                </p>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <h3 className="text-3xl font-extrabold mt-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </h3>
              <p className="text-green-400 text-sm mt-1 font-semibold">
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Skills & Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Core Skills */}
          <div
            className="bg-slate-800/60 p-6 rounded-2xl shadow-lg border border-slate-700 
                          transform transition-all duration-500 hover:scale-105 hover:rotate-1 
                          hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:border-blue-500 cursor-pointer"
          >
            <h3 className="text-xl font-bold mb-4">Core Skills</h3>
            {[
              { skill: "Google Ads", level: "95%" },
              { skill: "Facebook Marketing", level: "88%" },
              { skill: "SEO Optimization", level: "92%" },
              { skill: "Content Strategy", level: "85%" },
              { skill: "Analytics & Reporting", level: "90%" },
              { skill: "Email Marketing", level: "87%" },
            ].map((s, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>{s.skill}</span>
                  <span>{s.level}</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-400 via-purple-500 to-slate-500 h-2 rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                    style={{ width: s.level }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Projects */}
          <div
            className="bg-slate-800/60 rounded-2xl p-8 shadow-lg relative overflow-hidden 
                          transform transition-all duration-500 hover:scale-105 hover:rotate-1 
                          hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] border border-slate-700 hover:border-blue-500"
          >
            <h3 className="text-xl font-bold mb-4">Recent Projects</h3>
            {[
              {
                title: "TechCorp Product Launch",
                company: "TechCorp Inc.",
                result: "340% ROI increase",
                status: "Completed",
                date: "Dec 2024",
              },
              {
                title: "E-commerce Holiday Campaign",
                company: "ShopSmart",
                result: "2.1M impressions",
                status: "Active",
                date: "Nov 2024",
              },
              {
                title: "SaaS Lead Generation",
                company: "CloudFlow",
                result: "450 qualified leads",
                status: "Completed",
                date: "Oct 2024",
              },
            ].map((proj, i) => (
              <div
                key={i}
                className="bg-slate-900/50 p-4 rounded-lg mb-3 border border-slate-700 shadow-md 
                           transform transition-all duration-500 hover:scale-105 hover:rotate-1 
                           hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:border-blue-500 cursor-pointer"
              >
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold">{proj.title}</h4>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${
                      proj.status === "Completed"
                        ? "bg-green-600/20 text-green-400"
                        : "bg-blue-600/20 text-blue-400"
                    }`}
                  >
                    {proj.status}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{proj.company}</p>
                <p className="text-green-400 text-sm mt-1">{proj.result}</p>
                <p className="text-gray-500 text-xs mt-1">{proj.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const Profile = () => <UIBody content={<ProfileDashboard />} />;
export default Profile;
