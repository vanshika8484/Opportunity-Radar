// import React, { useState, useEffect } from 'react';
// import AOS from 'aos';
// import 'aos/dist/aos.css';

// const App = () => {
//   // --- State for Dynamic Image Fetcher ---
//   const [randomImage, setRandomImage] = useState("https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1170&auto=format&fit=crop");

//   // --- State for Slider ---
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const sliderImages = [
//     "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1170&auto=format&fit=crop",
//     "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1171&auto=format&fit=crop",
//     "https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=1171&auto=format&fit=crop",
//     "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1170&auto=format&fit=crop",
//     "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1170&auto=format&fit=crop"
//   ];

//   // --- Initialize Effects ---
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });

//     const fetchImage = () => {
//       const accessKey = "Su8JPTeS18piEXHB8tPVdYlL1nlfrh5NO2MbYOYY06U";
//       const url = `https://api.unsplash.com/photos/random?query=technology,future,ai&client_id=${accessKey}`;

//       fetch(url)
//         .then(res => {
//           if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//           return res.json();
//         })
//         .then(data => {
//           setRandomImage(`${data.urls.raw}&w=720&h=600&fit=crop&q=80`);
//         })
//         .catch(err => {
//           console.error("Image load error:", err);
//         });
//     };

//     fetchImage();
//     const imageInterval = setInterval(fetchImage, 30000); // New image every 30s

//     return () => clearInterval(imageInterval);
//   }, []);

//   // --- Slider Logic ---
//   useEffect(() => {
//     const sliderInterval = setInterval(() => {
//       setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
//     }, 5000);
//     return () => clearInterval(sliderInterval);
//   }, [sliderImages.length]);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));
//   };

//   return (
//     <div className="bg-slate-50 font-sans text-slate-600 overflow-x-hidden selection:bg-indigo-500 selection:text-white">

//       {/* --- Decorative Background Blobs --- */}
//       <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
//         <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
//         <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
//       </div>

//       {/* --- Header (Glassmorphism) --- */}
//       <header className="fixed top-0 w-full z-50 glass transition-all duration-300">
//       <div className="container mx-auto flex flex-wrap p-4 flex-col md:flex-row items-center">

//         {/* Logo + Title */}
//         <a
//           href="#"
//           className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0 group"
//         >
//           <div className="relative h-10 w-10 flex items-center justify-center">
//             <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full animate-spin-slow blur-sm opacity-70 group-hover:opacity-100 transition"></div>

//             <img
//               src="/logo.png"
//               alt="Opportunity Radar Logo"
//               className="relative h-10 w-10 rounded-full object-contain bg-white border-2 border-indigo-100 z-10"
//             />
//           </div>

//           <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
//             OPPORTUNITY RADAR
//           </span>
//         </a>

//         {/* Navigation */}
//         <nav className="ml-auto flex items-center space-x-8 mb-4 md:mb-0 font-medium">
//           {/* <a
//             href="#"
//             className="hover:text-indigo-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-indigo-600 after:transition-all hover:after:w-full cursor-pointer"
//           >
//             Dashboard
//           </a> */}

//           <a
//             href="#"
//             className="hover:text-indigo-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-indigo-600 after:transition-all hover:after:w-full cursor-pointer"
//           >
//             Job/Opportunities
//           </a>
//         </nav>

//         {/* Contact Button */}
//         <button className="ml-auto inline-flex items-center bg-gray-900 text-white border-0 py-2 px-5 focus:outline-none hover:bg-gray-700 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 cursor-pointer">
//           Contact Us
//           <svg
//             fill="none"
//             stroke="currentColor"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="2"
//             className="w-4 h-4 ml-1"
//             viewBox="0 0 24 24"
//           >
//             <path d="M5 12h14M12 5l7 7-7 7"></path>
//           </svg>
//         </button>

//       </div>
//     </header>

//       {/* --- Main Hero Section --- */}
//       <section className="text-gray-600 body-font pt-24">
//         <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
//           <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0 relative" data-aos="fade-right" data-aos-duration="1000">
//              {/* Image Decoration */}
//              <div className="absolute -inset-2 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-30 animate-pulse"></div>
//             <img
//               className="relative object-cover object-center rounded-lg shadow-2xl w-full h-auto z-10 border border-white/50"
//               src={randomImage}
//               alt="Technology Visualization"
//             />
//           </div>
//           <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center relative z-10" data-aos="fade-left" data-aos-duration="1000">
//             <h1 className="title-font sm:text-6xl text-5xl mb-6 font-extrabold text-gray-900 animate-fadeInDown tracking-tight">
//               Visualize Skills, <br className="hidden lg:inline-block" />
//               <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
//                 Discover Careers
//               </span>
//             </h1>
//             <p className="mb-8 leading-relaxed text-lg text-gray-600 animate-fadeInDown" style={{ animationDelay: '0.2s' }}>
//               Unlock insights with precision. <br/>
//               <span className="font-semibold text-gray-800">OPPORTUNITY RADAR:</span> Your smart radar to spot job trends and skill opportunities ahead.
//             </p>
//             <div className="flex justify-center animate-fadeInDown" style={{ animationDelay: '0.4s' }}>
//               <button className="inline-flex text-white bg-gradient-to-r from-indigo-600 to-purple-600 border-0 py-3 px-8 focus:outline-none hover:from-indigo-700 hover:to-purple-700 rounded-full text-lg shadow-xl shadow-indigo-500/40 transform transition hover:-translate-y-1 hover:scale-105 cursor-pointer">
//                 Explore Careers
//               </button>
//               <button className="ml-4 inline-flex text-gray-700 bg-white border border-gray-200 py-3 px-8 focus:outline-none hover:bg-gray-50 rounded-full text-lg shadow-sm hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer">
//                 Watch Demo
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- Intro / Mission --- */}
//       <section className="bg-gray-900 text-white body-font relative overflow-hidden">
//         {/* Abstract Background pattern */}
//         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

//         <div className="container px-5 py-24 mx-auto flex flex-col relative z-10">
//           <div className="lg:w-4/5 mx-auto" data-aos="fade-up">
//             <div className="sm:pl-8 sm:py-8 sm:border-l-4 border-indigo-500 text-left bg-gray-800/50 p-8 rounded-r-xl backdrop-blur-sm">
//               <h2 className="leading-relaxed text-4xl mb-6 font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
//                 Enhance Job Prospects with Visualization
//               </h2>
//               <p className="leading-relaxed text-xl mb-6 text-gray-300 font-light">
//                 Discover your career potential with Opportunity Radar's innovative skills visualization platform. We empower job seekers by transforming skills into visual opportunities, streamlining the job search process.
//               </p>
//               <a href="#" className="text-indigo-400 inline-flex items-center hover:text-white transition-colors duration-300 group font-semibold cursor-pointer">
//                 Learn More
//                 <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 24 24">
//                   <path d="M5 12h14M12 5l7 7-7 7"></path>
//                 </svg>
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- Features Grid (Hover Cards) --- */}
//       <section className="text-gray-600 body-font">
//         <div className="container px-5 py-24 mx-auto">
//           <div className="flex flex-col text-center w-full mb-12">
//             <h2 className="text-xs text-indigo-500 tracking-widest font-medium title-font mb-1">FEATURES</h2>
//             <h1 className="sm:text-3xl text-2xl font-bold title-font text-gray-900">Everything you need to succeed</h1>
//           </div>
//           <div className="flex flex-wrap -m-4">
//             {[
//               { title: "About", desc: "Your guide to jobs, skills, and the future of work.", delay: 100, icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
//               { title: "Dashboards", desc: "Data-driven dashboards to uncover trends.", delay: 200, icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
//               { title: "Opportunities", desc: "Latest job openings tailored to your skills.", delay: 300, icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
//               { title: "Add Listing", desc: "Introduce new opportunities to the network.", delay: 400, icon: "M12 4v16m8-8H4" }
//             ].map((item, index) => (
//               <div key={index} className="p-4 xl:w-1/4 lg:w-1/2 md:w-full" data-aos="fade-up" data-aos-delay={item.delay}>
//                 <div className="h-full p-8 rounded-xl bg-white border border-gray-100 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-2 group">
//                   <div className="absolute top-0 right-0 -mr-3 -mt-3 w-20 h-20 rounded-full bg-indigo-50 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

//                   <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-5 flex-shrink-0 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
//                     <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
//                        <path d={item.icon}></path>
//                     </svg>
//                   </div>

//                   <h2 className="text-xl text-gray-900 font-bold title-font mb-2">{item.title}</h2>
//                   <p className="leading-relaxed text-base mb-4 text-gray-500 flex-grow">{item.desc}</p>
//                   <a href="#" className="text-indigo-500 inline-flex items-center font-semibold group-hover:text-indigo-600 cursor-pointer">
//                     Explore
//                     <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" viewBox="0 0 24 24">
//                       <path d="M5 12h14M12 5l7 7-7 7"></path>
//                     </svg>
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- Middle Hero / CTA (Parallax) --- */}
//       <section className="hero-bg relative h-[60vh] flex items-center justify-center text-center text-white bg-fixed">
//         <div className="hero-overlay absolute inset-0 z-10 backdrop-blur-[2px]"></div>
//         <div className="relative z-20" data-aos="zoom-in" data-aos-duration="800">
//           <p className="text-4xl font-extrabold md:text-6xl px-4 tracking-tight drop-shadow-lg">
//             Skills Shaping Tomorrow
//           </p>
//           <div className="h-1 w-24 bg-indigo-500 mx-auto my-6 rounded-full"></div>
//           <div className="flex md:mt-6 mt-8 justify-center gap-4">
//             <button className="px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg transition-all shadow-[0_0_20px_rgba(79,70,229,0.5)] hover:shadow-[0_0_30px_rgba(79,70,229,0.7)] hover:-translate-y-1 cursor-pointer">
//               Get Started
//             </button>
//             <button className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white font-bold text-lg transition-all hover:-translate-y-1 cursor-pointer">
//               Sign In
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* --- Detailed Features (Glass Cards) --- */}
//       <section className="text-gray-600 body-font">
//         <div className="container px-5 py-24 mx-auto">
//           <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
//             {[
//               {
//                 title: "AI-Powered Job Recommendations",
//                 desc: "Leverage advanced AI to discover opportunities that perfectly align with your skills.",
//                 img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1170&auto=format&fit=crop",
//                 delay: 100
//               },
//               {
//                 title: "Skill Gap Analysis",
//                 desc: "Identify the skills you need for your dream job and bridge the gap.",
//                 img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1176&auto=format&fit=crop",
//                 delay: 200
//               },
//               {
//                 title: "Industry Trends",
//                 desc: "Stay one step ahead with real-time insights into emerging industries.",
//                 img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1170&auto=format&fit=crop",
//                 delay: 300
//               }
//             ].map((item, index) => (
//               <div key={index} className="p-4 md:w-1/3 sm:mb-0 mb-6" data-aos="fade-up" data-aos-delay={item.delay}>
//                 <div className="h-full rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
//                   <div className="h-48 overflow-hidden">
//                     <img alt={item.title} className="object-cover object-center h-full w-full transform hover:scale-110 transition-transform duration-700" src={item.img} />
//                   </div>
//                   <div className="p-6">
//                     <h2 className="text-xl font-bold title-font text-gray-900 mb-2">{item.title}</h2>
//                     <p className="text-base leading-relaxed mb-4 text-gray-600">{item.desc}</p>
//                     <a href="#" className="text-indigo-600 font-semibold inline-flex items-center group cursor-pointer">
//                       Read Details
//                       <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 24 24">
//                         <path d="M5 12h14M12 5l7 7-7 7"></path>
//                       </svg>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- Image Slider Section (Enhanced) --- */}
//       <section className="text-gray-600 body-font overflow-hidden relative">
//         <div className="container mx-auto py-24 px-4" data-aos="fade-in">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-extrabold text-gray-900 mb-2">Visualizing Future Work</h2>
//             <p className="text-gray-500">Swipe through the technologies defining the next decade.</p>
//           </div>

//           <div className="slider-container group border-4 border-white/50 relative">
//             <div className="slides-wrapper" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
//               {sliderImages.map((img, idx) => (
//                 <div key={idx} className="w-full h-full flex-shrink-0 relative">
//                     <img src={img} alt={`Slide ${idx}`} className="slide-image" />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                         <p className="text-white text-xl font-medium">Explore the possibilities of tomorrow.</p>
//                     </div>
//                 </div>
//               ))}
//             </div>

//             {/* Nav Buttons with Glassmorphism */}
//             <button onClick={prevSlide} className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md border border-white/30 text-white p-4 rounded-full hover:bg-white/40 transition hover:scale-110 cursor-pointer shadow-lg">
//               &#10094;
//             </button>
//             <button onClick={nextSlide} className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md border border-white/30 text-white p-4 rounded-full hover:bg-white/40 transition hover:scale-110 cursor-pointer shadow-lg">
//               &#10095;
//             </button>

//             {/* Dots */}
//             <div className="absolute bottom-6 left-0 right-0 text-center flex justify-center gap-2">
//               {sliderImages.map((_, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setCurrentSlide(idx)}
//                   className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-white w-8 shadow-[0_0_10px_white]' : 'bg-white/50 w-2 hover:bg-white/80'}`}
//                 ></button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- Contact & Map Section (Clean & Modern) --- */}
//       <section className="text-gray-600 body-font relative bg-gray-50">
//         <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
//           <div className="lg:w-2/3 md:w-1/2 bg-gray-300 rounded-2xl overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative shadow-2xl" data-aos="fade-right">
//             <iframe
//               width="100%"
//               height="100%"
//               className="absolute inset-0"
//               title="map"
//               scrolling="no"
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d223978.15679130348!2d77.23021495038859!3d28.699854479106065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1bb41c50fdf%3A0xe6f06fd26a7798ba!2sGhaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1759404304782!5m2!1sen!2sin"
//               style={{ filter: 'grayscale(1) contrast(1.2) opacity(0.6)' }}
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//             ></iframe>
//             <div className="bg-white relative flex flex-wrap py-6 rounded-xl shadow-lg w-full border border-gray-100">
//               <div className="lg:w-1/2 px-6">
//                 <h2 className="title-font font-bold text-gray-900 tracking-widest text-xs mb-1">ADDRESS</h2>
//                 <p className="mt-1 text-sm">Ghaziabad, Uttar Pradesh</p>
//               </div>
//               <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
//                 <h2 className="title-font font-bold text-gray-900 tracking-widest text-xs mb-1">EMAIL</h2>
//                 <a className="text-indigo-500 leading-relaxed hover:underline cursor-pointer text-sm">opp_ahead@gmail.com</a>
//                 <h2 className="title-font font-bold text-gray-900 tracking-widest text-xs mt-4 mb-1">PHONE</h2>
//                 <p className="leading-relaxed text-sm">+91 9058135360</p>
//               </div>
//             </div>
//           </div>

//           <div className="lg:w-1/3 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0 p-8 rounded-2xl shadow-xl border border-gray-100" data-aos="fade-left">
//             <h2 className="text-gray-900 text-2xl mb-1 font-bold title-font">Feedback</h2>
//             <p className="leading-relaxed mb-5 text-gray-500">We’d love to hear your thoughts.</p>
//             <div className="relative mb-4">
//               <label htmlFor="name" className="leading-7 text-sm text-gray-600 font-medium">Name</label>
//               <input type="text" id="name" name="name" className="w-full bg-gray-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>
//             <div className="relative mb-4">
//               <label htmlFor="email" className="leading-7 text-sm text-gray-600 font-medium">Email</label>
//               <input type="email" id="email" name="email" className="w-full bg-gray-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>
//             <div className="relative mb-4">
//               <label htmlFor="message" className="leading-7 text-sm text-gray-600 font-medium">Message</label>
//               <textarea id="message" name="message" className="w-full bg-gray-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"></textarea>
//             </div>
//             <button className="text-white bg-indigo-600 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-700 rounded-lg text-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 cursor-pointer font-medium">
//               Send Message
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* --- Footer (Dark Theme) --- */}
//       <footer className="bg-gray-900 text-gray-300 body-font border-t border-gray-800">
//         <div className="container px-5 py-12 mx-auto flex items-center sm:flex-row flex-col">
//           <a className="flex title-font font-medium items-center md:justify-start justify-center text-white">
//             <div className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold p-2 shadow-[0_0_15px_rgba(99,102,241,0.5)]">OR</div>
//             <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-purple-200">Opportunity Radar</span>
//           </a>
//           <p className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-800 sm:py-2 sm:mt-0 mt-4">
//             © 2025 Opportunity Radar —
//             <a href="https://twitter.com/knyttneve" className="text-gray-400 ml-1 hover:text-white transition-colors" rel="noopener noreferrer" target="_blank">@opportunityradar</a>
//           </p>
//           <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
//             <a className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 cursor-pointer transform hover:scale-110">
//               <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
//                 <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
//               </svg>
//             </a>
//             <a className="ml-3 text-gray-400 hover:text-indigo-400 transition-colors duration-300 cursor-pointer transform hover:scale-110">
//               <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
//                 <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
//               </svg>
//             </a>
//             <a className="ml-3 text-gray-400 hover:text-indigo-400 transition-colors duration-300 cursor-pointer transform hover:scale-110">
//               <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
//                 <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
//                 <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
//               </svg>
//             </a>
//             <a className="ml-3 text-gray-400 hover:text-indigo-400 transition-colors duration-300 cursor-pointer transform hover:scale-110">
//               <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
//                 <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
//                 <circle cx="4" cy="4" r="2" stroke="none"></circle>
//               </svg>
//             </a>
//           </span>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../src/components/DashboardPage";
import Home from "../src/components/Home";
import JobSearch from "../src/components/JobSearch";
import SignIn from "./components/SignIn";
import SignUp from "./components/Signup";
import JobSeekerSignUp from "./components/JobSeekerSignup";
import RecruiterSignUp from "./components/RecruiterSignUp";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobSearch" element={<JobSearch />} />
        <Route path="/signIn" element={<SignIn />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/jobseekerSignUp" element={<JobSeekerSignUp />} />
        <Route path="/recruiterSignUp" element={<RecruiterSignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
