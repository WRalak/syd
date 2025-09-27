"use client";

import Image from "next/image";

export default function YiellohExperience() {
  return (
    <div className="w-full mx-auto py-4 px-6 md:py-10 lg:px-16 xl:px-68 2xl:px-72 flex flex-col relative max-w-screen-2xl lg:justify-center">
    
      
       

      {/* Content */}
      <div className="flex-1">
        {/* Header: Logo, Name, Dot, and Dates */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Image
              src="/yiello.png"
              alt="Yielloh Logo"
              width={24}
              height={24}
              className="object-contain"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold">Yielloh</h2>
            <img src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover" />
          </div>
          <p className="text-gray-800 font-bold text-[14px] leading-[18px] tracking-normal">Aug 2014 - 2017</p>
        </div>

        {/* Role and Description */}
        <div className="space-y-4">
          <p className="text-gray-500 font-medium text-xs">
            Role: <span className="font-medium text-gray-800">Designer</span>
          </p>
          <p className="text-gray-800 font-medium text-xs">
            Yielloh was a <strong>mobile-only microblogging platform,</strong> and my entry point into UI/UX design.  As <br /> the
            sole designer, I was responsible for:
          </p>
          <ul className="list-none space-y-2">
            <li className="flex items-start font-medium text-gray-800 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-1.5 flex-shrink-0"></span>
              <span>
                <strong>UI Design</strong> – Crafting the app’s interface for a seamless user experience.
              </span>
            </li>
            <li className="flex items-start font-medium text-gray-800 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-1.5 flex-shrink-0"></span>
              <span>
                <strong>Graphic Design</strong> – Creating visuals to enhance branding and engagement.
              </span>
            </li>
            <li className="flex items-start font-medium text-gray-800 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-1.5 flex-shrink-0"></span>
              <span>
                <strong>App Testing</strong> – Ensuring usability and refining the final product.
              </span>
            </li>
          </ul>
          <p className="text-gray-800 font-medium text-xs">
            This experience gave me a strong foundation in <strong>end-to-end product design,</strong> from concept to <br /> launch.
          </p>
        </div>
      </div>
    </div>
  );
}