import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const Signin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white/80 p-8 shadow-2xl backdrop-blur-md lg:p-10">
        <div className="text-center">{/* Header Text */}
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Welcome Back!
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access your dashboard.
          </p>
        </div>

        {
          /* Error Message */
          error && (
            <div
              className="relative rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700"
              role="alert"
            >
              <span className="block sm:inline">{error}</span>
            </div>
          )
        }

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div> {/* Email Field*/}
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
              <div className="mt-1">
                <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange}
                  className="block w-full rounded-lg border border-gray-300 bg-white/50 px-4 py-3 text-gray-900 shadow-sm transition-all focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div> {/* Password Field*/}
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative mt-1">
                <input id="password" name="password" type={showPass ? "text" : "password"} autoComplete="current-password" required value={formData.password} onChange={handleChange}
                  className="block w-full pr-10 rounded-lg border border-gray-300 bg-white/50 px-4 py-3 text-gray-900 shadow-sm transition-all focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-indigo-600"
                >
                  {showPass ? <Eye /> : <EyeOff />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end"> {/* Forgot Password Link*/}
              <Link to="/forgot-password" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 hover:underline">Forgot Password?</Link>
            </div>
          </div>

          <div> {/* Submit Button*/}
            {
              formData.email && formData.password ? (
                <Link to="/dashboard" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 hover:underline">
                <button type = "submit" className  = "group relative flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-indigo-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                  Sign in
                </button>
                </Link>
              ) : (
                <button type = "submit" className  = "group relative flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-indigo-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                  Sign in
                </button>
              )
            }
          </div>
        </form>

        <div className="relative mt-8"> {/* Or Divider*/}
          <div className="absolute inset-0 flex items-center" aria-hidden="true"><div className="w-full border-t border-gray-300" /></div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-transparent px-4 text-gray-500">Or</span>
          </div>
        </div>

        <p className = "mt-10 text-center text-sm text-gray-500">{/* Sign Up Link*/}
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500 hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
