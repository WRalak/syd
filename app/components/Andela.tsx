"use client";

import Image from "next/image";

export default function AndelaExperience() {
  return (
    <div
      className="w-full py-4 px-6 md:py-10 lg:px-16 xl:px-68 2xl:px-72 flex flex-col bg-gray-50"
      style={{ minHeight: "142px" }}
    >
      {/* Content */}
      <div className="flex-1 max-w-3xl">
        {/* Header: Logo, Name, Dot, and Dates */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-2">
          <div className="flex items-center gap-2">
            <Image
              src="/andela.png"
              alt="Andela Logo"
              width={24}
              height={24}
              className="object-contain"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold ">Andela</h2>
            <Image src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover" height={4} width={4}/>
          </div>
          <p className="text-gray-800 font-bold text-[14px] leading-[18px] tracking-normal ">
            2020 - 2021
          </p>
        </div>

        {/* Role and Description */}
        <div className="space-y-2">
          <p className="text-gray-500 font-medium text-xs ">
            Role: <span className="font-medium text-gray-800">Senior Product Designer</span>
          </p>
          <p className="text-gray-800 font-medium text-xs leading-[18px] ">
            Through Andela, a contracting firm, I have had the opportunity to collaborate with companies such as{" "}
            <strong>
              IMS <br /> Global Ventures
            </strong>{" "}
            and Goldman Sachs, contributing to impactful design solutions across diverse industries.
          </p>
        </div>
      </div>
    </div>
  );
}