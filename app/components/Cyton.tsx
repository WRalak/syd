"use client";

import Image from "next/image";

export default function CytonnExperience() {
  return (
    <div className="w-full py-4 px-6 md:py-10 lg:px-16 xl:px-68 2xl:px-72 flex flex-col max-w-screen-2xl">
      {/* Content */}
      <div className="flex-1 max-w-3xl">
        {/* Header: Logo, Name, Dot, and Dates */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-2">
          <div className="flex items-center gap-2">
            <Image
              src="/cyto.png"
              alt="Cytonn Investments Logo"
              width={24}
              height={24}
              className="object-contain"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold ">Cytonn Investments</h2>
            <Image src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover " height={4} width={4}/>
          </div>
          <p className="text-gray-800 font-bold text-[14px] leading-[18px] tracking-normal ">
            Apr 2017 - Jan 2018
          </p>
        </div>

        {/* Role and Description */}
        <div className="space-y-2">
          <p className="text-gray-500 font-medium text-xs ">
            Role: <span className="font-medium text-gray-800">Assistant UI/UX Designer</span>
          </p>
          <p className="text-gray-800 font-medium text-xs ">
            This was my first role as a <strong>UX & UI Designer</strong>, where I honed my skills by learning from senior <br /> designers and gaining hands-on experience in user experience design.
          </p>
          <p className="text-gray-800 font-medium text-xs ">
            At Cytonn, I was responsible for designing key internal systems, including:
          </p>
          <ul className="list-none space-y-2">
            <li className="flex items-start font-medium text-gray-800 text-xs">
              <span className="w-1.5 h-1.5 rounded-full mr-2 mt-2 flex-shrink-0"></span>
              <span>
                <strong>Board Management System</strong>
              </span>
            </li>
            <li className="flex items-start font-medium text-gray-800 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-2 flex-shrink-0"></span>
              <span>
                <strong>Content Management System (CMS)</strong>
              </span>
            </li>
            <li className="flex items-start font-medium text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-2 flex-shrink-0"></span>
              <span className="text-gray-800 font-medium">
                <strong>Cytonn Mobile App</strong> – The company&apos;s first mobile app, enabling customers to track their <br />
                investments and savings (available on the Play Store).
              </span>
            </li>
          </ul>

          <p className="text-gray-800 font-semibold text-xs ">Deliverables</p>
          <ul className="list-none space-y-2">
            <li className="flex items-start font-medium text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-2 flex-shrink-0"></span>
              <span className="text-gray-800 font-medium">
                <strong>User Interviews</strong> to understand customer needs
              </span>
            </li>
            <li className="flex items-start font-medium text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-2 flex-shrink-0"></span>
              <span className="text-gray-800 font-medium">
                <strong>Mobile App Design</strong> for a seamless investment experience
              </span>
            </li>
            <li className="flex items-start font-medium text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-800 mr-2 mt-2 flex-shrink-0"></span>
              <span className="text-gray-800 font-medium">
                <strong>Admin Dashboard Design</strong> for internal management
              </span>
            </li>
          </ul>

          <p className="text-gray-800 font-medium text-xs ">
            This role was instrumental in shaping my approach to <strong>user-centered design</strong> and building <br /> impactful
            digital products.
          </p>
        </div>
      </div>
    </div>
  );
}