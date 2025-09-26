"use client";

import Image from "next/image";

export default function AndelaExperience() {
  return (
    <div className="w-full mx-auto py-4 px-6 md:py-10 lg:px-16 xl:px-68 2xl:px-72 flex flex-col relative max-w-screen-2xl lg:justify-center">
      {/* Background Gradient */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div
          className="absolute hidden lg:block"
          style={{
            background:
              "linear-gradient(45deg, rgba(253, 224, 71, 0.15), rgba(250, 204, 21, 0.12), rgba(245, 158, 11, 0.1))",
            width: "400px",
            height: "400px",
            left: "70%",
            top: "0px",
            filter: "blur(80px)",
            borderRadius: "100%",
          }}
        />
        <div
          className="absolute lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(253, 224, 71, 0.12), rgba(250, 204, 21, 0.1), rgba(245, 158, 11, 0.08))",
            width: "350px",
            height: "350px",
            top: "0",
            left: "50%",
            transform: "translateX(-50%)",
            filter: "blur(70px)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* Content */}
      <div className="flex-1">
        {/* Header: Logo, Name, Dot, and Dates */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Image
              src="/andela.png"
              alt="Andela Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold">Andela</h2>
            <img src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover" />
          </div>
          <p className="text-gray-800 font-bold text-[14px] leading-[18px] tracking-normal">2020 - 2021</p>
        </div>

        {/* Role and Description */}
        <div className="space-y-4">
          <p className="text-gray-500 font-medium text-xs">
            Role: <span className="font-medium text-gray-800">Senior Product Designer</span>
          </p>
          <p className="text-gray-800 font-medium text-xs">
            Through Andela, a contracting firm, I collaborated with companies such as <strong>IMS Global Ventures</strong> and{" "}
            <strong>Goldman Sachs,</strong> contributing to impactful design solutions across diverse industries.
          </p>
        </div>
      </div>
    </div>
  );
}