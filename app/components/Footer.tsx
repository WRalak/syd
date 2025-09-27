"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="
        w-full mx-auto 
        py-4 px-6 md:py-10 lg:px-16 xl:px-68 2xl:px-72 
        flex flex-col md:flex-row flex-wrap justify-between gap-4 
        max-w-screen-2xl 
        text-xs 
        bg-white
      "
    >
      {/* Left Side */}
      <div className="flex flex-wrap items-center gap-x-2 font-medium text-gray-800">
        <span className=" border-gray-300">+254 716 909 815</span>
        <span className="text-blue-400 text-[10px]">|</span>
        <span className=" border-gray-300">georgeralak@gmail.com</span>
        <span className="text-blue-500 text-[10px]">|</span>
        <a
          href="https://www.linkedin.com/in/george-s-ralak-28051552/"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-gray-800 text-gray-800 "
        >
          LinkedIn
        </a>
        <span className="text-blue-400 text-[10px]">|</span>
        <a
          href="https://www.behance.net/georgeralak"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-gray-800 text-gray-800 "
        >
          Behance
        </a>
        <span className="text-blue-500 text-[10px]">|</span>
        <a
          href="https://dribbble.com/sid_ralak"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-gray-800 text-gray-800 "
        >
          Dribbble
        </a>
      </div>

      {/* Right Side */}
      <div className="text-center md:text-right w-full md:w-auto">
        <p className="font-medium text-gray-800">
          Developed by{" "}
          <Link
            href="mailto:wallaceralak@gmail.com"
            className="border-b border-orange-600 text-orange-600 "
          >
            Wallace Ralak
          </Link>
        </p>
      </div>
    </footer>
  );
}