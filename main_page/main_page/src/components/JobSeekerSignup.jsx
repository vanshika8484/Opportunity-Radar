import React from 'react';
import { FaGoogle } from "react-icons/fa";

const JobSeekerSignUp = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4">
      {/* Main Card Container */}
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden min-h-[500px]">
        
        {/* LEFT SIDE: Image (Job Seeker Context) */}
        <div className="hidden md:block w-1/2 relative">
          <img 
            // Placeholder image for "Job Seeker/Success"
            src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1000&auto=format&fit=crop" 
            alt="Job Seeker" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Blue tint overlay to make text readable if you ever add text here, 
              and to match the color theme */}
          <div className="absolute inset-0 bg-blue-900/10"></div>
        </div>

        {/* RIGHT SIDE: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          
          {/* 1. Heading & Small Font */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Create Account</h1>
            <p className="text-gray-500 font-medium">Find the next opportunity!</p>
          </div>

          {/* 2. Google Sign Up Button */}
          <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 text-gray-700 font-medium hover:bg-gray-50 hover:border-blue-400 transition-all duration-200 cursor-pointer mb-6">
            <FaGoogle className="text-blue-500 text-lg" />
            <span>Sign up with Google</span>
          </button>

          {/* 3. OR Divider */}
          <div className="relative flex py-2 items-center mb-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 text-xs uppercase tracking-wider">
              OR signup with email
            </span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* 4. The Form Fields */}
          <form className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="text-gray-700 text-sm font-semibold block mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Ex. John Doe"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-700 text-sm font-semibold block mb-1">Email</label>
              <input
                type="email"
                placeholder="example@mail.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-700 text-sm font-semibold block mb-1">Password</label>
              <input
                type="password"
                placeholder="Min 8 characters"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
              />
            </div>

            {/* 5. Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 hover:shadow-lg transform active:scale-[0.98] transition-all duration-200 mt-4 cursor-pointer"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account? 
            <a href="/signin" className="text-blue-600 font-bold underline ml-1">Login</a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default JobSeekerSignUp;