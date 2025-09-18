import React from "react";
import { FaSearch, FaBullhorn, FaChartBar } from "react-icons/fa";

const cards = [
  {
    icon: <FaSearch />,
    title: "SEO & Content Strategy",
    description:
      "Dominate search rankings with our comprehensive SEO and content marketing approach.",
    list: [
      "Technical SEO Audit",
      "Content Calendar",
      "Keyword Strategy",
      "Performance Tracking",
    ],
  },
  {
    icon: <FaBullhorn />,
    title: "Paid Advertising",
    description:
      "Maximize ROI with precision-targeted campaigns across all major platforms.",
    list: [
      "Google Ads Management",
      "Social Media Ads",
      "Retargeting Campaigns",
      "A/B Testing",
    ],
  },
  {
    icon: <FaChartBar />,
    title: "Analytics & Insights",
    description:
      "Make informed decisions with advanced analytics and comprehensive reporting.",
    list: [
      "Custom Dashboards",
      "Conversion Tracking",
      "ROI Analysis",
      "Monthly Reports",
    ],
  },
];

const MarketingSolutions = () => {
  return (
    <section className="bg-slate-900 py-20 px-4 md:px-10 lg:px-20">
      {/* Header Section */}
      <div className="text-center mb-14">
        <span className="text-blue-400 font-medium text-sm uppercase tracking-widest">
          Our Solutions
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
          Comprehensive Digital Marketing Solutions
        </h2>
        <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
          From strategy to execution, we provide end-to-end digital marketing
          solutions that drive real business results and sustainable growth.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="group bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 text-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-blue-500/40 hover:-translate-y-1 border border-slate-700"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-full mb-4 text-blue-400 text-xl transition-transform duration-300 group-hover:scale-110">
              {card.icon}
            </div>
            <h4 className="text-xl font-semibold mb-2 group-hover:text-blue-300 transition-colors duration-300">
              {card.title}
            </h4>
            <p className="text-slate-300 text-sm mb-4">{card.description}</p>
            <ul className="text-slate-400 text-sm space-y-1 pl-4 list-disc">
              {card.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <button className="mt-6 bg-blue-500/20 text-blue-300 border border-blue-500/40 px-4 py-2 rounded-md font-medium transition-all duration-300 hover:bg-blue-500 hover:text-white">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarketingSolutions;
