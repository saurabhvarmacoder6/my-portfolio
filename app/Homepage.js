"use client"

import Navbar from "./Navbar"
import { FaGithub } from "react-icons/fa6"
import { FaLinkedin } from "react-icons/fa6"
import { MdEmail } from "react-icons/md"
import { FaLaptopCode, FaPaintbrush, FaRocket, FaCode } from "react-icons/fa6"

export default function Homepage() {
  return (
    <div className="bg-[#030712] min-h-screen ">

      <Navbar />

      <div id="home" className="relative z-0 flex flex-col items-center pt-30  text-white overflow-hidden px-4">

        {/* Background Glow */}
        <div className="absolute top-[18%] w-125 h-62.5 rounded-full border-t border-cyan-400/40 bg-linear-to-b from-cyan-500/10 to-transparent blur-3xl animate-pulse"></div>


        {/* Floating Blur Balls */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-52 h-52 bg-blue-500/10 rounded-full blur-3xl"></div>

        {/* Glow Effect */}
        <div className="absolute top-[20%] w-150 h-75 rounded-full border-t border-blue-400/40 bg-linear-to-b from-blue-500/10 to-transparent blur-md pointer-events-none animate-pulse"></div>

        {/* Glow Line */}
        <div className=" absolute top-[10%] w-125 h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent shadow-[0_-10px_30px_5px_rgba(34,211,238,0.4)]"></div>


        <div className="relative z-10 text-center max-w-3xl animate-fadeUp">

          {/* Badge */}
          <div className="inline-block mb-6 px-5 py-2 border border-cyan-400/20 bg-cyan-400/5 rounded-full text-cyan-300 text-sm backdrop-blur-md shadow-lg animate-bounceSlow">
            Available For Work & Internship
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-b from-white via-slate-200 to-slate-400 leading-tight mb-6">

            Hi, I'm Saurabh <br />

            <span className="bg-clip-text text-transparent bg-linear-to-r from-cyan-100 to-blue-400">
              Frontend Developer
            </span>

          </h1>

          {/* Paragraph */}
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-8 leading-8">
            I build modern, responsive and interactive web applications using
            React, Next.js, Tailwind CSS and Redux Toolkit.
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">

            <a href="#project" className="px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-slate-300  shadow-[0_0_20px_rgba(255,255,255,0.15)] ">
              View Projects
            </a>

            <a href="https://github.com/saurabhvarmacoder6" target="_blank" rel="noopener noreferrer" className="px-8 py-2.5 bg-slate-900 border border-slate-700 text-sm font-semibold rounded-full hover:bg-slate-800 ">
              Github
            </a>

          </div>
        </div>
      </div>

      {/* about section */}
      <section id="about" className="bg-[#030712] text-white py-28 px-6 md:px-16">

        {/* Heading */}
        <div className="text-center mb-16">

          <h1 className="text-3xl md:text-4xl font-bold text-cyan-400">

            About Me

          </h1>

          <div className="w-40 h-1 bg-cyan-400 mx-auto mt-4 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

        </div>


        {/* Main Container */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side Image */}
          <div className="relative flex justify-center">

            {/* Glow */}
            <div className="absolute w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

            {/* Image Card */}
            <div className="relative bg-white/5 border border-white/10 rounded-3xl p-4 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500">

              <div className="w-70 md:w-87.5 h-95 rounded-2xl overflow-hidden bg-slate-900">

                {/* Replace Image */}
                <img
                  src="saurabh.png"
                  alt="profile"
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                />

              </div>

            </div>

          </div>



          {/* Right Side Content */}
          <div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">

              Passionate Frontend Developer Creating

              <span className="block text-cyan-400 mt-2">

                Modern Web Experiences

              </span>

            </h2>


            <p className="text-slate-400 leading-8 text-base md:text-lg mb-8">

              I’m a frontend developer passionate about building modern,
              responsive and interactive web applications using React,
              Next.js, Tailwind CSS and Redux Toolkit.

              <br />
              <br />

              I enjoy creating clean UI, smooth user experiences and
              real-world projects with modern technologies.

            </p>


            {/* Cards */}
            <div className="grid grid-cols-2 gap-5 mb-10">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300 backdrop-blur-xl">

                <h1 className="text-3xl font-bold text-cyan-400">
                  5+
                </h1>

                <p className="text-slate-400 mt-2">
                  Projects Built
                </p>

              </div>



              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300 backdrop-blur-xl">

                <h1 className="text-3xl font-bold text-cyan-400">
                  React
                </h1>

                <p className="text-slate-400 mt-2">
                  Frontend Stack
                </p>

              </div>

            </div>



            {/* Button */}
            <a href="/saurabh.resume.pdf" download className="cursor-pointer px-8 py-3 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-300">

              Download Resume

            </a>

          </div>

        </div>

      </section>

      {/* skill section */}
      <section id="skill" className="bg-[#030712] text-white py-24 px-6 md:px-16 z-0">

        {/* Heading */}
        <div className="text-center mb-16">

          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">
            My Skills
          </h1>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Technologies and tools I use for building modern
            responsive web applications.
          </p>

        </div>



        {/* Skills Grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">



          {/* Skill Card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                HTML
              </h1>

              <span className="text-cyan-400 font-semibold">
                90%
              </span>

            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[90%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>





          {/* CSS */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                CSS
              </h1>

              <span className="text-cyan-400 font-semibold">
                85%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[85%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>





          {/* JavaScript */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                JavaScript
              </h1>

              <span className="text-cyan-400 font-semibold">
                80%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[80%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>

          {/* mongodb */}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                MongoDB
              </h1>

              <span className="text-cyan-400 font-semibold">
                60%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[60%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>

          {/* react */}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                React.js
              </h1>

              <span className="text-cyan-400 font-semibold">
                90%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[90%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>

          {/* next.js */}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                Next.js
              </h1>

              <span className="text-cyan-400 font-semibold">
                75%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[75%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>

          {/* Git and GitHub */}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                Git & GitHub
              </h1>

              <span className="text-cyan-400 font-semibold">
                80%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[80%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>

          {/* tailwind css */}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">

                Tailwind CSS
              </h1>

              <span className="text-cyan-400 font-semibold">
                90%
              </span>

            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

              <div className="w-[90%] h-full bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>

            </div>

          </div>

        </div>

      </section>

      {/* projects section */}

      <section id="project" className="bg-[#030712] z-0 text-white py-24 px-6 md:px-16 overflow-hidden">

        {/* Heading */}
        <div className="text-center mb-16">

          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">
            Projects
          </h1>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Some of my featured projects built using modern
            frontend technologies and responsive UI design.
          </p>

        </div>



        {/* Projects Grid */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-3 gap-10">



          {/* Project Card */}
          <div className="flex flex-col justify-between items-center p-4 group bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

            {/* Image */}
            <div className="relative overflow-hidden">

              <div className="p-4 rounded-lg h-50 bg-slate-900">
                <img
                  src="laptop-store.png"
                  alt="project-1"
                  className="w-full h-full object-fit rounded-lg"
                />
              </div>

              {/* Glow */}
              <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all duration-500"></div>

            </div>



            {/* Content */}
            <div className="p-7">

              <h1 className="text-3xl font-bold mb-4">
                Laptop Store Website
              </h1>
              <div className="flex flex-col gap-8">

                <p className="text-slate-400 leading-7">
                  A modern responsive E-commerce website built using
                  React, Tailwind CSS and Redux Toolkit with cart,
                  compare and product filtering features.
                </p>



                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mb-6">

                  <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                    React
                  </span>

                  <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                    Tailwind
                  </span>

                  <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                    Redux
                  </span>

                </div>
              </div>



              {/* Buttons */}
              <div className="flex lg:flex-row  flex-col gap-4">

                <a
                  href="https://laptop-storepc.netlify.app" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition-all duration-300"
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/saurabhvarmacoder6/laptop-e-com-store" target="_blank" rel="noopener noreferrer"
                  className="px-6 py-2.5 text-center rounded-full border border-white/10 hover:border-cyan-400/40 bg-white/5 transition-all duration-300"
                >
                  Github
                </a>

              </div>

            </div>

          </div>





          {/* Second Project */}
          <div className="flex flex-col justify-between items-center p-4 group bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

            <div className="relative overflow-hidden">

              <div className="p-4 rounded-lg h-50 bg-slate-900">
                <img
                  src="my-cart.png"
                  alt="project-2"
                  className="w-full h-full object-fit rounded-lg"
                />
              </div>

              <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all duration-500"></div>

            </div>



            <div className="p-7">

              <h1 className="text-3xl font-bold mb-4">
                E-commerce Website
              </h1>
              <div className="flex flex-col gap-8">
                <p className="text-slate-400 leading-7">
                  Modern E-commerce website built using HTML, CSS and JavaScript.
                  Includes responsive UI, add to cart functionality and localStorage cart system.

                </p>



                <div className="flex flex-wrap gap-3 mb-6">

                  <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                    Html
                  </span>

                  <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                    Vanilla Css
                  </span>

                  <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                    JavaScript
                  </span>

                </div>
              </div>



              <div className="flex lg:flex-row flex-col gap-4">

                <a
                  href="https://mycart-store.netlify.app/" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition-all duration-300"
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/saurabhvarmacoder6/e-commerce-website" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full border border-white/10 hover:border-cyan-400/40 bg-white/5 transition-all duration-300"
                >
                  Github
                </a>

              </div>

            </div>

          </div>


          {/* Third Project */}

          <div className="flex flex-col justify-between items-center p-4 group bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

            <div className="relative overflow-hidden">

              <div className="p-4 rounded-lg h-50 bg-slate-900">
                <img
                  src="upi-app.png"
                  alt="project-3"
                  className="w-full h-full object-fit rounded-lg"
                />
              </div>

              <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all duration-500"></div>

            </div>



            <div className="p-7">

              <h1 className="text-3xl font-bold mb-4">
                UPI Payment App
              </h1>
              <div className="flex flex-col gap-8">
              <p className="text-slate-400 leading-7">
                Built a full-stack UPI-inspired payment application using Next.js,
                React, MongoDB, Tailwind CSS, and REST APIs.

              </p>



              <div className="flex flex-wrap gap-3 mb-6">

                <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  Next.js
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  Tailwind
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  MoongoDB
                </span>

              </div>
              </div>


              <div className="flex lg:flex-row flex-col gap-4">

                <a
                  href="https://upi-app-eosin.vercel.app/upi" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition-all duration-300"
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/saurabhvarmacoder6/Upi-App" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full border border-white/10 hover:border-cyan-400/40 bg-white/5 transition-all duration-300"
                >
                  Github
                </a>

              </div>

            </div>

          </div>

          {/* Fourth Project */}
          <div className="flex flex-col justify-between items-center p-4 group bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

            <div className="relative overflow-hidden">

              <div className="p-4 rounded-lg h-50 bg-slate-900">
                <img
                  src="weather-app.png"
                  alt="project-4"
                  className="w-full h-full object-fit rounded-lg"
                />
              </div>

              <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all duration-500"></div>

            </div>

            <div className="p-7">

              <h1 className="text-3xl font-bold mb-4">
                Weather App
              </h1>
              <div className="flex flex-col gap-8">
              <p className="text-slate-400 leading-7">
                Real-time weather application using API integration. search any city to get live weather updates with clean and responsive UI.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">

                <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  Html
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  Vanilla Css
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  JavaScript
                </span>

              </div>
              </div>

              <div className="flex lg:flex-row flex-col gap-4">

                <a
                  href="https://saurabh-weather.netlify.app" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition-all duration-300"
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/saurabhvarmacoder6/weather-app-vanilla-js" target="_blank" rel="noopener noreferrer"
                  className="px-6 text-center py-2.5 rounded-full border border-white/10 hover:border-cyan-400/40 bg-white/5 transition-all duration-300"
                >
                  Github
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* why hire me */}
      <section className="relative bg-[#030712] text-white py-28 px-6 overflow-hidden z-0">

        {/* Glow Effects */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-125 h-62.5 bg-cyan-500/10 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Heading */}
          <div className="text-center mb-16">

            <h1 className="text-4xl md:text-5xl font-bold mb-5 bg-linear-to-b from-white to-slate-400 text-transparent bg-clip-text">
              Why Hire Me
            </h1>

            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              I focus on building clean, responsive and modern web applications
              with smooth UI and real-world functionality.
            </p>

          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

            {/* Card 1 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

              <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 text-2xl mb-6">
                <FaLaptopCode size={28} />
              </div>

              <h2 className="text-2xl font-semibold mb-4">
                Responsive Design
              </h2>

              <p className="text-slate-400 leading-7">
                Websites that work perfectly on mobile,
                tablet and desktop screens.
              </p>

            </div>

            {/* Card 2 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

              <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 text-2xl mb-6">
                <FaPaintbrush size={28} />
              </div>

              <h2 className="text-2xl font-semibold mb-4">
                Clean UI
              </h2>

              <p className="text-slate-400 leading-7">
                Modern and premium user interfaces with
                smooth user experience and animations.
              </p>

            </div>

            {/* Card 3 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

              <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 text-2xl mb-6">
                <FaRocket size={28} />
              </div>

              <h2 className="text-2xl font-semibold mb-4">
                Fast Performance
              </h2>

              <p className="text-slate-400 leading-7">
                Optimized frontend performance for fast
                loading and smooth interaction.
              </p>

            </div>

            {/* Card 4 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2">

              <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 text-2xl mb-6">
                <FaCode size={28} />
              </div>

              <h2 className="text-2xl font-semibold mb-4">
                Real Projects
              </h2>

              <p className="text-slate-400 leading-7">
                Experience building real-world projects
                using React, Next.js and MongoDB.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* contact section */}
      <section id="contact" className="relative bg-[#030712] text-white z-0 py-28 px-6 overflow-hidden overflow-x-hidden">

        {/* Glow Effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-75 md:w-125 h-50 md:h-62.5 bg-cyan-500/10 blur-[120px] rounded-full"></div>

        <div className="max-w-6xl mx-auto relative z-10">

          {/* Heading */}
          <div className="text-center mb-16">

            <h1 className="text-4xl md:text-5xl font-bold mb-5 bg-linear-to-b from-white to-slate-400 text-transparent bg-clip-text">
              Contact Me
            </h1>

            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-8">
              Have a project idea or want to work together?
              Feel free to contact me anytime.
            </p>

          </div>

          {/* Contact Box */}
          <div className="grid lg:grid-cols-2 gap-10 ">

            {/* Left Side */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

              <h2 className="text-3xl font-semibold mb-6">
                Let's Talk
              </h2>

              <p className="text-slate-400 leading-8 mb-10">
                I'm available for freelance work,
                internships and frontend projects.
                Send me a message and I'll reply soon.
              </p>

              <div className="space-y-6">

                {/* Email */}
                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300">
                    <MdEmail size={28} />
                  </div>

                  <div>
                    <a className="font-semibold text-lg" href="mailto:saurabhkumar9099310496@gmail.com">
                      Email
                    </a>

                    <p className="text-slate-400">
                      gmail.com
                    </p>
                  </div>

                </div>

                {/* Github */}
                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300">
                    <FaGithub size={28} />
                  </div>

                  <div>
                    <a className="font-semibold text-lg" href="https://github.com/saurabhvarmacoder6" target="_blank" rel="noopener noreferrer">
                      Github
                    </a>

                    <p className="text-slate-400">
                      gitub.com
                    </p>
                  </div>

                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300">
                    <FaLinkedin size={28} />
                  </div>

                  <div>
                    <a className="font-semibold text-lg" href="https://www.linkedin.com/in/saurabh-kumar-0978773b8/" target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>

                    <p className="text-slate-400">
                      linkedin.com
                    </p>
                  </div>

                </div>

              </div>

            </div>

            {/* Right Side Form */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

              <form className="space-y-6">

                <div>
                  <label className="block mb-3 text-slate-300">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400/40 transition-all"
                  />
                </div>

                <div>
                  <label className="block mb-3 text-slate-300">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400/40 transition-all"
                  />
                </div>

                <div>
                  <label className="block mb-3 text-slate-300">
                    Message
                  </label>

                  <textarea
                    rows="6"
                    placeholder="Write your message..."
                    className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400/40 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  className="w-full py-4 rounded-xl bg-cyan-400 text-black font-semibold hover:scale-[1.02] transition-all duration-300"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      {/* footer section */}

      <footer className="relative z-0 bg-[#030712] text-white px-6 pt-24 pb-10 overflow-hidden border-t border-white/10">

        {/* Glow Effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-112.5 h-45 bg-cyan-500/10 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Top Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">

            {/* Logo & About */}
            <div>

              <h1 className="text-3xl font-bold mb-5 bg-linear-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
                SAURABH
              </h1>

              <p className="text-slate-400 leading-8">
                Frontend developer focused on building
                modern, responsive and premium web
                applications using React, Next.js and
                Tailwind CSS.
              </p>

            </div>

            {/* Quick Links */}
            <div>

              <h2 className="text-xl font-semibold mb-6">
                Quick Links
              </h2>

              <ul className="space-y-4 text-slate-400">

                <li className="hover:text-cyan-400 transition-all cursor-pointer">
                  Home
                </li>

                <li className="hover:text-cyan-400 transition-all cursor-pointer">
                  About
                </li>

                <li className="hover:text-cyan-400 transition-all cursor-pointer">
                  Skills
                </li>

                <li className="hover:text-cyan-400 transition-all cursor-pointer">
                  Projects
                </li>

              </ul>

            </div>

            {/* Technologies */}
            <div>

              <h2 className="text-xl font-semibold mb-6">
                Technologies
              </h2>

              <ul className="space-y-4 text-slate-400">

                <li>HTML5</li>
                <li>CSS3</li>
                <li>JavaScript</li>
                <li>React.js</li>
                <li>Next.js</li>

              </ul>

            </div>

            {/* Contact */}
            <div>

              <h2 className="text-xl font-semibold mb-6">
                Contact
              </h2>

              <div className="space-y-4 text-slate-400">

                <p>
                  saurabhkumar9099310496@gmail.com
                </p>

                <p>
                  https://github.com/saurabhvarmacoder6
                </p>

                <p>
                  https://linkedin.com/in/saurabh-kumar-0978773b8
                </p>

              </div>

            </div>

          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">

            <p className="text-slate-500 text-sm">
              © 2026 Saurabh. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">

              <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all cursor-pointer">
                <FaGithub size={20} />
              </div>

              <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all cursor-pointer">
                <FaLinkedin size={20} />
              </div>

              <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all cursor-pointer">
                <MdEmail size={20} />
              </div>

            </div>

          </div>

        </div>
      </footer>
    </div>
  )
}