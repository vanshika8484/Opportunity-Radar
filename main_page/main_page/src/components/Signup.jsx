import React from 'react';
import { FaUser, FaBriefcase } from "react-icons/fa"; // Using icons to make the buttons look better
import { Link } from 'react-router-dom';

const SignUpSelection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
      {/* Main Card */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden p-8 md:p-10">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">
            Opportunity Radar Welcomes!
          </h1>
          <p className="text-gray-500 text-lg">
            Let's setup searches your way
          </p>
        </div>

        {/* Selection Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          
          {/* Button 1: Job Seeker */}
          <Link 
            className="flex-1 flex flex-col items-center justify-center p-6 rounded-xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group cursor-pointer"
           to="/jobseekerSignUp"
          >
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FaUser className="text-2xl" />
            </div>
            <span className="font-bold text-gray-700 group-hover:text-blue-700 text-lg">Job Seeker</span>
          </Link>

          {/* Button 2: Recruiter */}
          <Link 
            className="flex-1 flex flex-col items-center justify-center p-6 rounded-xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group cursor-pointer"
            to="/recruiterSignUp"
          >
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FaBriefcase className="text-2xl" />
            </div>
            <span className="font-bold text-gray-700 group-hover:text-purple-700 text-lg">Recruiter</span>
          </Link>

        </div>

        {/* Footer Section */}
        <div className="mt-10 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <a href="/signin" className="text-blue-600 underline font-bold ml-1">
              Login
            </a>
          </p>
        </div>

      </div>
    </div>
  );
};

export default SignUpSelection;