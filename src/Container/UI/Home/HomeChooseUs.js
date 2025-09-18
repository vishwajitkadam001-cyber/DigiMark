import React from "react";
import { FaBolt, FaGlobe, FaShieldAlt } from "react-icons/fa";

const cards = [
  {
    icon: <FaBolt />,
    title: "Marketing Automation",
    description:
      "Streamline your marketing processes with intelligent automation workflows.",
    list: ["Email Sequences", "Lead Nurturing", "Behavioral Triggers", "CRM Integration"],
    colors: {
     from: "from-blue-900",
      hoverShadow: "hover:shadow-blue-500/40",
      iconBg: "bg-blue-500/20",
      iconText: "text-blue-400",
      hoverText: "group-hover:text-blue-300",
      btnBg: "bg-blue-500/20",
      btnText: "text-blue-300",
      btnBorder: "border-blue-500/40",
      btnHover: "hover:bg-blue-500",
    },
  },
  {
    icon: <FaGlobe />,
    title: "Digital Transformation",
    description:
      "Modernize your entire digital presence with our comprehensive approach.",
    list: ["Website Optimization", "UX/UI Enhancement", "Mobile Strategy", "Integration Solutions"],
    colors: {
      from: "from-blue-900",
      hoverShadow: "hover:shadow-blue-500/40",
      iconBg: "bg-blue-500/20",
      iconText: "text-blue-400",
      hoverText: "group-hover:text-blue-300",
      btnBg: "bg-blue-500/20",
      btnText: "text-blue-300",
      btnBorder: "border-blue-500/40",
      btnHover: "hover:bg-blue-500",
    },
  },
  {
    icon: <FaShieldAlt />,
    title: "Brand Protection",
    description:
      "Safeguard and enhance your brand reputation across all digital channels.",
    list: ["Reputation Management", "Crisis Response", "Brand Monitoring", "Review Management"],
    colors: {
      from: "from-blue-900",
      hoverShadow: "hover:shadow-blue-500/40",
      iconBg: "bg-blue-500/20",
      iconText: "text-blue-400",
      hoverText: "group-hover:text-blue-300",
      btnBg: "bg-blue-500/20",
      btnText: "text-blue-300",
      btnBorder: "border-blue-500/40",
      btnHover: "hover:bg-blue-500",
    },
  },
];

const HomeChooseUs = () => {
  return (
    <section className="bg-slate-900 md:px-10 lg:px-20">
      {/* Service Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`group bg-gradient-to-br ${card.colors.from} via-slate-900 to-slate-950 text-white rounded-xl shadow-lg p-6 transition-all duration-300 ${card.colors.hoverShadow} hover:-translate-y-1 border border-slate-700`}
          >
            <div
              className={`flex items-center justify-center w-12 h-12 ${card.colors.iconBg} rounded-full mb-4 ${card.colors.iconText} text-xl mx-auto transition-transform duration-300 group-hover:scale-110`}
            >
              {card.icon}
            </div>
            <h4
              className={`text-xl font-semibold mb-2 transition-colors duration-300 ${card.colors.hoverText}`}
            >
              {card.title}
            </h4>
            <p className="text-slate-300 text-sm mb-4">{card.description}</p>
            <ul className="text-slate-400 text-sm space-y-1 pl-4 list-disc">
              {card.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <button
              className={`mt-6 ${card.colors.btnBg} ${card.colors.btnText} ${card.colors.btnBorder} border px-4 py-2 rounded-md font-medium transition-all duration-300 ${card.colors.btnHover} hover:text-white`}
            >
              Learn More
            </button>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white rounded-xl py-10 px-6 text-center shadow-lg">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Transform Your Business?
        </h3>
        <p className="text-sm md:text-base mb-6 max-w-2xl mx-auto text-slate-300">
          Get a custom digital marketing strategy tailored to your business goals and industry.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:opacity-90 transition-all">
          Get Custom Strategy
        </button>
      </div>
    </section>
  );
};

export default HomeChooseUs;
