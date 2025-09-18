import React from 'react'

const HomeAbout = () => {
  return (
    <section className="   px-8 md:px-20 py-16">
      {/* Case Study Header */}
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-white flex items-center gap-2">
          HealthCare Pro 
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Healthcare</span>
        </h2>
        <p className="text-slate-300 mt-2">
          Local SEO and reputation management established market dominance in their region.
        </p>
        <p className="text-sm text-slate-400 mt-1">
          Timeline: <span className="font-medium text-white">8 months</span>
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 rounded-xl shadow-lg text-center 
                        transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <p className="text-3xl font-bold text-indigo-400">+380%</p>
          <p className="text-slate-300">Patient Inquiries</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 rounded-xl shadow-lg text-center 
                        transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <p className="text-3xl font-bold text-indigo-400">+290%</p>
          <p className="text-slate-300">Local Visibility</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 rounded-xl shadow-lg text-center 
                        transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <p className="text-3xl font-bold text-indigo-400">+450%</p>
          <p className="text-slate-300">Online Reviews</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white rounded-xl py-10 px-6 text-center shadow-lg">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Transform Your Business?
        </h3>
        <p className="text-sm md:text-base mb-6 max-w-2xl mx-auto text-slate-300">
          Get a custom digital marketing strategy tailored to your business goals and industry.
        </p>
        <button className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white font-semibold px-6 py-3 rounded-md hover:opacity-90 transition-all">
          Get Custom Strategy
        </button>
      </div>
    </section>
  )
}

export default HomeAbout
