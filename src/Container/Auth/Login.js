// src/Container/Auth/Login.js
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdRemoveRedEye } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import useApiCallHooks from "../../hooks/useApiCallHooks";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [response, loading, error, callAPI, statusCode] = useApiCallHooks();

  const validate = () => {
    let newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";

    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    callAPI("post", "login", form);
  };

  useEffect(() => {
    if (response && statusCode === 200) {
      toast.success("Login successful 🎉");
      if (response.token) localStorage.setItem("authToken", response.token);
      setTimeout(() => navigate("/dashboard"), 1200);
    }
  }, [response, statusCode, navigate]);

  useEffect(() => {
    if (error) {
      toast.error("Login failed: " + (typeof error === "string" ? error : JSON.stringify(error)));
    }
  }, [error]);

  return (
    <section className="login-alt bg-gradient-to-b from-slate-950 to-slate-900 text-white min-h-screen flex flex-col">
      <Toaster position="top-right" />
      {/* Navbar */}
      <div className="px-5 py-5 fixed top-0 w-full flex justify-between items-center backdrop-blur-sm bg-slate-950/80 shadow-md z-50">
        <Link to="/" className="text-3xl font-bold tracking-wide text-white">
          DigiMark
        </Link>
        <Link to="/register" className="text-sm text-blue-500 hover:text-white transition">
          Sign Up
        </Link>
      </div>

      {/* Main Grid */}
      <div className="flex flex-1 flex-col lg:flex-row items-center justify-center pt-24 lg:pt-0 px-6 gap-8 min-h-screen">
        {/* Login Form */}
        <div className="flex justify-center w-full lg:w-1/2">
          <div className="bg-slate-950 p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-700 w-full max-w-md">
            <h4 className="text-3xl md:text-4xl text-blue-500 font-semibold mb-2">Welcome Back</h4>
            <p className="text-gray-300 mb-6 font-light text-sm md:text-base">
              Log in to manage your campaigns and grow your business online.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Email */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-400">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  className={`px-4 py-3 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 border ${
                    errors.email ? "border-red-500" : "border-gray-600"
                  } text-white outline-none focus:ring-2 focus:ring-blue-500 transition duration-300`}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div className="flex flex-col relative">
                <label className="mb-1 text-sm font-medium text-gray-400">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  className={`px-4 py-3 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 border ${
                    errors.password ? "border-red-500" : "border-gray-600"
                  } text-white outline-none focus:ring-2 focus:ring-blue-500 transition duration-300`}
                />
                <MdRemoveRedEye
                  className="absolute right-3 top-3/4 transform -translate-y-1/2 text-lg cursor-pointer text-gray-400 hover:text-white transition"
                  onClick={() => setShowPassword(!showPassword)}
                />
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              </div>

              <div className="text-right">
                <Link to="#" className="text-sm text-blue-500 hover:underline transition">
                  Forgot Password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-blue-500 rounded-2xl text-white font-semibold hover:bg-blue-600 shadow-lg hover:shadow-xl transition duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                    <span>Logging in...</span>
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Swiper Section */}
        <div className="hidden lg:flex flex-col items-center justify-center w-1/2 h-full gap-4">
          <h4 className="text-3xl font-medium mb-2 text-white">Boost Your Digital Presence</h4>
          <p className="text-gray-300 text-sm md:text-base text-center px-4">
            Discover tools, strategies, and insights to grow your online business effectively.
          </p>

          <Swiper
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 2500 }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            className="w-80 h-48"
          >
            {[
              "https://img.rasset.ie/001e55b7-1600.jpg",
              "https://th.bing.com/th/id/OIP.Jp4SVPM2kjWAAZyhJjDycAHaEK?w=302&h=180",
              "https://th.bing.com/th/id/OIP.jqunZzcD8e-cFCuT_YFGxQHaEJ?w=287&h=180",
            ].map((src, idx) => (
              <SwiperSlide key={idx}>
                <img
                  src={src}
                  alt={`Slide ${idx + 1}`}
                  className="w-80 h-48 object-cover rounded-xl shadow-lg"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Login;
