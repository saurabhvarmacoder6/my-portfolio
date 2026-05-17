"use client"

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {

    const [open, setOpen] = useState(false)

    let style = "cursor-pointer text-gray-200 hover:text-white transition-all"

    return (
        <>
            <div className="flex justify-between items-center p-6 sticky bg-[#030712] top-0 z-10">

                <div className="flex items-center gap-4">
                    <span className="text-white text-xl">➲</span> <h1 className="text-xl font-bold text-white z-50">SAURABH</h1>
                </div>

                {/* Desktop Navbar */}
                <ul className="hidden md:flex gap-10 font-semibold text-lg">
                    <li className={style}><a href="#home">Home</a></li>
                    <li className={style}><a href="#about">About Us</a></li>
                    <li className={style}><a href="#skill">Skills</a></li>
                    <li className={style}><a href="#project">Projects</a></li>
                </ul>

                {/* Desktop Button */}
                <a
                    href="#contact"
                    className="hidden md:block font-semibold text-md bg-white py-2 px-6 rounded-full"
                >
                    Contact Us
                </a>

                {/* Hamburger */}
                <button
                    onClick={() => setOpen(true)}
                    className="md:hidden text-white z-50"
                >
                    <Menu size={30} />
                </button>
            </div>

            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 z-40 ${open ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={() => setOpen(false)}
            ></div>

            {/* Mobile Sidebar */}
            <div
                className={`fixed top-0 left-0 h-screen w-65 bg-black border-r border-gray-800 p-6 z-50 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >

                {/* Close Button */}
                <div className="flex justify-end mb-10">
                    <button
                        onClick={() => setOpen(false)}
                        className="text-white"
                    >
                        <X size={30} />
                    </button>
                </div>

                {/* Mobile Menu */}
                <ul className="flex flex-col gap-8 font-semibold text-lg">
                    <li className={style}><a href="#home">Home</a></li>
                    <li className={style}><a href="#about">About Us</a></li>
                    <li className={style}><a href="#skill">Skills</a></li>
                    <li className={style}><a href="#project">Projects</a></li>
                </ul>

                <a
                    href="#contact"
                    className="inline-block mt-10 font-semibold text-md bg-white py-2  px-6 rounded-full"
                >
                    Contact Us
                </a>
            </div>
        </>
    )
}