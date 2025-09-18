import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "CEO, TechStart Inc.",
    initials: "SJ",
    text: "DigitalPro transformed our online presence completely. Our leads increased by 400% in just 6 months!",
  },
  {
    name: "Michael Chen",
    title: "Marketing Director, GrowthCo",
    initials: "MC",
    text: "The ROI we've seen from their campaigns is incredible. Professional, responsive, and results-driven.",
  },
  {
    name: "Emily Rodriguez",
    title: "Founder, CreativeStudio",
    initials: "ER",
    text: "Their social media strategy helped us reach audiences we never thought possible. Highly recommended!",
  },
];

const HomeOffer = () => {
  return (
    <section className="py-20 px-4 md:px-10 lg:px-20 bg-slate-900">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          What Our Clients Say
        </h2>
        <p className="text-slate-300 mt-3 max-w-xl mx-auto">
          Don't just take our word for it – hear from the businesses we've helped grow
        </p>
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="group bg-gradient-to-br from-blue-100 to-blue-300 text-white rounded-xl shadow-lg p-6 relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Quote icon */}
            <div className="absolute -top-4 left-4 bg-blue-500 text-white w-8 h-8 flex items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-110">
              <FaQuoteLeft />
            </div>

            {/* Stars */}
            <div className="flex text-yellow-400 text-sm mb-4">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <FaStar key={i} />
                ))}
            </div>

            {/* Quote Text */}
            <p className="text-slate-800 text-sm mb-6 transition-colors duration-300 group-hover:text-slate-900">
              "{testimonial.text}"
            </p>

            {/* User info */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-orange-400 to-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                {testimonial.initials}
              </div>
              <div>
                <p className="font-semibold text-slate-900 group-hover:text-blue-800 transition-colors duration-300">
                  {testimonial.name}
                </p>
                <p className="text-sm text-slate-700 group-hover:text-slate-800 transition-colors duration-300">
                  {testimonial.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeOffer;
