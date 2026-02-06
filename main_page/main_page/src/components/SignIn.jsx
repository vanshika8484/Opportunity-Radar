import React from 'react';
import { FaGoogle, FaLinkedin, FaGithub } from "react-icons/fa";

const SignIn = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4">
      {/* Main Card Container - Flex row for side-by-side layout */}
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden min-h-[500px]">
        
        {/* LEFT SIDE: Image (Hidden on mobile, visible on medium screens and up) */}
        <div className="hidden md:block w-1/2 relative">
          <img 
            // Placeholder AI/Tech image. Replace this URL with your local image: src="/your-image.png"
            src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop" 
            alt="AI Opportunity Radar" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Optional Overlay to make text pop if you add text over image, or just to tint it blue */}
          <div className="absolute inset-0 bg-blue-900/20"></div>
        </div>

        {/* RIGHT SIDE: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-blue-900 mb-2">Welcome!</h1>
            <p className="text-gray-500 px-10">Please enter your details to sign in.</p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="text-gray-700 text-sm font-medium block mb-2">E-Mail</label>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <div>
              <label className="text-gray-700 text-sm font-medium block mb-2">Password</label>
              <input
                type="password"
                name="password"
                required
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
               <label className="flex items-center text-gray-600">
                 <input type="checkbox" className="mr-2 text-blue-600 rounded" />
                 Remember me
               </label>
               <a href="#" className="text-blue-600 hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition duration-200 shadow-md cursor-pointer"
            >
              Log In
            </button>
          </form>

          {/* Divider & Socials */}
          <div className="mt-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">Or continue with</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <div className="flex justify-center space-x-6 mt-4">
              <button className=" cursor-pointer w-10 h-10 flex items-center justify-center border border-blue-200 rounded-full hover:bg-blue-50 transition">
            <FaGoogle className='text-xl text-blue-600' />
          </button>
          <button className=" cursor-pointer w-10 h-10 flex items-center justify-center border border-blue-200 rounded-full hover:bg-blue-50 transition">
            <FaLinkedin className='text-xl text-blue-600'/>
          </button>
          <button className=" cursor-pointer w-10 h-10 flex items-center justify-center border border-blue-200 rounded-full hover:bg-blue-50 transition">
            <FaGithub className='text-xl text-blue-600' />
          </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignIn;