import React from 'react';

const ContactSection = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Ready to Grow Your Business?
          </h2>
          <p className="text-slate-300 mt-2">
            Let's discuss how we can help you achieve your digital marketing goals
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Form */}
          <form
            className="bg-gradient-to-br from-blue-200 to-blue-400 p-8 rounded-lg shadow-lg"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Form submitted!');
            }}
          >
            <h3 className="font-bold text-lg mb-6 text-slate-900">Get Your Free Consultation</h3>

            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label htmlFor="firstName" className="block mb-1 text-sm font-medium text-slate-800">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  placeholder="John"
                  className="w-full rounded-md border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>
              <div className="flex-1">
                <label htmlFor="lastName" className="block mb-1 text-sm font-medium text-slate-800">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  placeholder="Doe"
                  className="w-full rounded-md border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block mb-1 text-sm font-medium text-slate-800">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="john@company.com"
                className="w-full rounded-md border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="company" className="block mb-1 text-sm font-medium text-slate-800">
                Company Name
              </label>
              <input
                type="text"
                id="company"
                placeholder="Your Company"
                className="w-full rounded-md border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="project" className="block mb-1 text-sm font-medium text-slate-800">
                Tell us about your project
              </label>
              <textarea
                id="project"
                rows="4"
                placeholder="Describe your digital marketing goals and challenges..."
                className="w-full rounded-md border border-slate-300 p-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-orange-500 text-white font-semibold py-2 rounded-md hover:opacity-90 transition"
            >
              Get Free Consultation →
            </button>
          </form>

          {/* Right: Contact Info + Audit */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-white mb-4">Let's Start the Conversation</h3>
              <p className="text-slate-300 mb-6">
                Ready to take your digital marketing to the next level? Our team of experts is here
                to help you create strategies that drive real results.
              </p>

              {/* Contact items */}
              <div className="space-y-5">
                {[
                  {
                    icon: (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-400 to-blue-400 p-2 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 12h.01M12 16h.01M8 12h.01M12 12v4m0-4V8m0 0l-3 3m3-3l3 3"
                        />
                      </svg>
                    ),
                    title: 'Email Us',
                    text: 'hello@digitalpro.com',
                  },
                  {
                    icon: (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-400 to-blue-400 p-2 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h1l2-2m10 10l-4-4m6 6v-3a3 3 0 00-3-3h-1m-4 4l-3 3m6-6h.01"
                        />
                      </svg>
                    ),
                    title: 'Call Us',
                    text: '+1 (555) 123-4567',
                  },
                  {
                    icon: (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-400 to-blue-400 p-2 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 11c1.38 0 2.5-1.12 2.5-2.5S13.38 6 12 6s-2.5 1.12-2.5 2.5S10.62 11 12 11z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 14c-2.67 0-8 1.34-8 4v1h16v-1c0-2.66-5.33-4-8-4z"
                        />
                      </svg>
                    ),
                    title: 'Visit Us',
                    text: '123 Marketing St, Digital City, DC 12345',
                  },
                ].map(({ icon, title, text }, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    {icon}
                    <div>
                      <h4 className="font-semibold text-white">{title}</h4>
                      <p className="text-slate-300 text-sm">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Marketing Audit box */}
            <div className="mt-10 bg-gradient-to-r from-blue-500 to-orange-500 p-6 rounded-lg text-white max-w-sm">
              <h4 className="font-bold mb-2">Free Marketing Audit</h4>
              <p className="text-sm mb-4">
                Get a comprehensive analysis of your current digital presence
              </p>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-md p-2 text-slate-900 placeholder-slate-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
