import { Link } from "react-router-dom";
import { MdRemoveRedEye } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import useApiCallHooks from "../../hooks/useApiCallHooks";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Register = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [response, loading, error, callAPI, statusCode] = useApiCallHooks();

  const validate = () => {
    const newErrors = {};
    if (!formData.first_name.trim()) newErrors.first_name = "First Name is required";
    if (!formData.last_name.trim()) newErrors.last_name = "Last Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Show toaster for missing fields
      toast.error("Please fill all required fields!");
      return;
    }

    const payload = { ...formData };
    try {
      const res = await callAPI("post", "register", payload);
      if (res?.data?.token) {
        localStorage.setItem("authToken", res.data.token);
        toast.success("Registered successfully!");
        setFormData({ first_name: "", last_name: "", email: "", password: "", role: "student" });
        setErrors({});
      } else {
        toast.error("Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration failed:", err);
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <section className="register-alt bg-gradient-to-b from-slate-950 to-slate-900 text-white min-h-screen flex flex-col justify-start">
      <Toaster position="top-right" reverseOrder={false} />
      {/* Navbar */}
      <div className="px-5 py-5 fixed top-0 w-full flex justify-between items-center backdrop-blur-sm bg-slate-950/80 shadow-md z-50">
        <Link to="/" className="text-3xl font-bold tracking-wide text-white">
          DigiMark
        </Link>
        <Link to="/login" className="text-sm text-blue-500 hover:text-white transition">
          Login
        </Link>
      </div>

      <div className="h-20"></div>

      <div className="flex flex-1 flex-col lg:flex-row items-center justify-center px-6 gap-6">
        {/* Form */}
        <div className="flex justify-center w-full lg:w-1/2">
          <div className="bg-slate-950 p-6 md:p-8 rounded-3xl shadow-2xl border border-gray-700 w-full lg:w-5/6">
            <h4 className="text-3xl md:text-3xl text-blue-500 font-semibold mb-2">Create an Account</h4>
            <p className="text-gray-300 mb-4 font-light text-sm">
              Sign up to manage your campaigns and grow your business online.
            </p>

            <form className="space-y-3" onSubmit={handleSubmit}>
              {[
                { label: "First Name", name: "first_name", type: "text", placeholder: "Enter your first name" },
                { label: "Last Name", name: "last_name", type: "text", placeholder: "Enter your last name" },
                { label: "Email", name: "email", type: "email", placeholder: "Enter your email" },
                { label: "Password", name: "password", type: showPassword ? "text" : "password", placeholder: "Enter your password", icon: true },
              ].map(({ label, name, type, placeholder, icon }) => (
                <div key={name} className="flex flex-col relative">
                  <label className="mb-1 text-sm font-medium text-gray-400">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                    className={`px-4 py-2 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 border ${
                      errors[name] ? "border-red-500" : "border-gray-600"
                    } text-white outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 text-sm`}
                  />
                  {icon && (
                    <MdRemoveRedEye
                      className="absolute right-3 top-3/4 transform -translate-y-1/2 text-lg cursor-pointer text-gray-400 hover:text-white transition"
                      onClick={() => setShowPassword(!showPassword)}
                    />
                  )}
                  {errors[name] && <span className="text-red-500 text-xs mt-1">{errors[name]}</span>}
                </div>
              ))}

              {/* Role */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-400">Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 border border-gray-600 text-white outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 text-sm"
                >
                  <option value="student">Student</option>
                  <option value="mentor">Mentor</option>
                  <option value="institution">Institution</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Register Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-blue-500 rounded-2xl text-white font-semibold hover:bg-blue-600 shadow-lg hover:shadow-xl transition duration-300 disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {loading && <span className="loader-border h-4 w-4 border-2 rounded-full border-white border-t-transparent animate-spin"></span>}
                {loading ? "Registering..." : "Register"}
              </button>

              <p className="text-center text-xs text-gray-400 mt-2">
                Already have an account?
                <Link to="/login" className="ml-1 text-blue-500 hover:underline transition">
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* Right Side Swiper */}
        <div className="hidden lg:flex flex-col items-center justify-center w-1/2 h-full gap-4">
          <h4 className="text-3xl font-medium mb-2 text-white relative">Boost Your Digital Presence</h4>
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

      {/* Loader CSS */}
      <style>
        {`
          .loader-border {
            border-top-color: transparent;
          }
        `}
      </style>
    </section>
  );
};

export default Register;
