import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link for navigation

export default function HomeBanner() {
  return (
    <div className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white min-h-screen flex items-center overflow-hidden">
        <div className="container mx-auto px-6 lg:flex items-center relative z-10">
          
          {/* Text Column */}
          <div className="lg:w-1/2 space-y-5 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-snug">
              Get The Most Out of <br />
              <span className="text-blue-400">Your Digital Marketing</span> Efforts
            </h1>
            <p className="text-slate-300 max-w-md text-base md:text-lg leading-relaxed">
              Helping you build your brand and grow your business with smart marketing
              strategies that deliver measurable results.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {/* Get Started Link */}
              <Link
                to="/get-started"
                className="inline-block bg-blue-500 hover:bg-blue-600 px-5 py-2.5 rounded-lg font-semibold shadow-md transition"
              >
                Get Started
              </Link>

              {/* Contact Us Link */}
              <Link 
                to="/contact"
                className="inline-block border border-white px-5 py-2.5 rounded-lg font-semibold hover:bg-white hover:text-slate-800 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Image with Decorative Layers */}
          <div className="lg:w-1/2 mt-10 lg:mt-0 flex justify-center relative">
            <div className="relative w-[300px] h-[300px] md:w-[350px] md:h-[350px]">
              
              {/* Glowing gradient blob behind */}
              <div className="absolute -top-7 -left-7 w-[400px] h-[400px] bg-gradient-to-r from-blue-500 via-blue-500 to-blue-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>

              {/* Rotated rectangle layers */}
              <div className="absolute inset-0 rounded-2xl border-2 border-white/20 rotate-6 scale-105"></div>
              <div className="absolute inset-0 rounded-2xl border-2 border-white/10 -rotate-12 scale-110"></div>

              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Marketing Team"
                className="relative z-10 w-full h-full object-cover rounded-2xl shadow-xl"
              />

              {/* Decorative gradient ring */}
              <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-blue-400 to-blue-400 opacity-50">
                <div className="w-full h-full bg-slate-800 rounded-xl"></div>
              </div>
            </div>
          </div>

        </div>

        {/* Decorative background overlay (smaller opacity) */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-0"></div>
      </section>
    </div>
  );
}
