
import axios from "axios";
import { useState } from "react";
import DevicePage from "./DevicePage";

function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
  };

  // Signup and Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      if (isSignup) {
        // SIGNUP API
        const response = await axios.post(
          "http://localhost:5000/api/auth/signup",
          {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password
          }
        );

        setMessage(response.data.message);

        // Switch to Sign In
        setIsSignup(false);

        setForm({
          name: "",
          email: "",
          password: ""
        });

      } else {
        // LOGIN API
        const response = await axios.post(
          "http://localhost:5000/api/auth/login",
          {
            email: form.email.trim(),
            password: form.password
          }
        );

        // Store JWT token
        localStorage.setItem(
          "token",
          response.data.token
        );

        // Store user information
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        setIsLoggedIn(true);
        setMessage(response.data.message);
      }

    } catch (error) {
      console.error(
        "Authentication Error:",
        error.response?.data || error.message
      );

      setMessage(
        error.response?.data?.message ||
        "Unable to connect to server"
      );

    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setIsSignup(false);

    setForm({
      name: "",
      email: "",
      password: ""
    });

    setMessage("");
  };

  // Dashboard
  if (isLoggedIn) {
    return <DevicePage onLogout={handleLogout} />;
  }

  return (
    <div className="h-screen overflow-hidden bg-[#f5f3ed] flex items-center justify-center p-3">

      <div className="w-full max-w-6xl h-[94vh] max-h-[760px] bg-white rounded-2xl overflow-hidden shadow-xl grid md:grid-cols-2">

        {/* Left Form Section */}
        <div className="flex flex-col justify-center px-8 sm:px-12 py-5">

          <h1 className="text-2xl font-bold text-slate-900 mb-6">
            HAHW<span className="text-indigo-600">.</span>
          </h1>

          <div className="max-w-md w-full mx-auto">

            <h2 className="text-3xl font-semibold text-slate-800">
              {isSignup ? "Create an account" : "Welcome back"}
            </h2>

            <p className="text-sm text-slate-500 mt-2 mb-6">
              {isSignup
                ? "Create your account to access the HAHW platform."
                : "Sign in to continue to your HAHW account."}
            </p>

            {/* Sign In / Sign Up Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-full mb-5">

              <button
                type="button"
                onClick={() => {
                  setIsSignup(false);
                  setMessage("");
                }}
                className={`w-1/2 py-3 rounded-full font-semibold transition ${
                  !isSignup
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600"
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsSignup(true);
                  setMessage("");
                }}
                className={`w-1/2 py-3 rounded-full font-semibold transition ${
                  isSignup
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600"
                }`}
              >
                Sign Up
              </button>

            </div>

            {/* Message */}
            {message && (
              <div className="mb-4 rounded-lg bg-indigo-50 text-indigo-700 px-4 py-3 text-sm">
                {message}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">

              {/* Name */}
              {isSignup && (
                <div>
                  <label className="block text-sm text-slate-500 mb-2">
                    Full name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-full bg-[#f5f5f2] px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm text-slate-500 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-full bg-[#f5f5f2] px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm text-slate-500 mb-2">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    minLength={6}
                    className="w-full rounded-full bg-[#f5f5f2] px-5 py-3 pr-20 outline-none focus:ring-2 focus:ring-indigo-300"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-3 text-sm text-indigo-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>

              {/* Forgot Password */}
              {!isSignup && (
                <div className="flex justify-end text-sm py-1">
                  <button
                    type="button"
                    className="text-indigo-600 hover:text-indigo-700"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white py-3 font-semibold transition"
              >
                {loading
                  ? "Please wait..."
                  : isSignup
                    ? "Create Account"
                    : "Sign In"}
              </button>

            </form>

            {/* Switch */}
            <p className="text-center text-sm text-slate-500 mt-5">

              {isSignup
                ? "Already have an account?"
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setMessage("");
                }}
                className="text-indigo-600 font-semibold ml-2"
              >
                {isSignup ? "Sign In" : "Sign Up"}
              </button>

            </p>

          </div>
        </div>

        {/* Right Image Section */}
        <div className="hidden md:block relative h-full bg-slate-900">

          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
            alt="Professional team working together"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

          <div className="absolute bottom-10 left-8 right-8 text-white">

            <p className="text-sm uppercase tracking-[3px] text-indigo-200">
              HAHW Monitoring System
            </p>

            <h2 className="text-3xl font-bold mt-3 leading-snug">
              Smarter Monitoring.
              <br />
              Safer Railways.
            </h2>

            <p className="text-slate-200 mt-3 leading-6">
              Intelligent monitoring of axle boxes, wheels and
              brake discs through railway IoT technology.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
