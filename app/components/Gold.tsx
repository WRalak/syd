"use client";

import Image from "next/image";

export default function GoldmanSachsExperience() {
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
              src="/image 18.png"
              alt="Goldman Sachs Logo"
              width={30}
              height={30}
              className="object-contain"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold">Goldman Sachs - Conflicts Resolutions Group (CRG)</h2>
            <img src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover" />
          </div>
          <p className="font-bold text-[14px] leading-[18px] tracking-normal text-gray-800">2021 - Jan, 2025</p>
        </div>

        {/* Role and Description */}
        <div className="space-y-4">
          <p className="text-gray-600 font-medium text-xs">
            Role: <span className="font-medium text-gray-800">Senior Product Designer</span>
          </p>

          <p className="text-gray-800 font-medium text-xs">
            <span className="text-gray-600">Task:</span> Redesigning the Conflicts and Resolutions System (CARS)
          </p>

          <p className="text-gray-800 font-medium text-xs">
            At Goldman Sachs, I led the redesign of the Conflicts and Resolutions System (CARS), a critical internal tool
            ensuring that investment deals were free from conflicts of interest.
          </p>

          {/* Project Overview */}
          <div>
            <p className="text-gray-800 font-medium text-xs">Project Overview:</p>
            <p className="text-gray-800 font-medium text-xs mt-1.5">CARS was primarily used by:</p>
            <ul className="list-disc pl-5 font-medium space-y-1 mt-2">
              <li className="text-gray-800 font-medium text-xs">
                <strong>Bankers</strong> – Responsible for sourcing new deals and initiating them in the system as "Checks."
              </li>
              <li className="text-gray-800 font-medium text-xs">
                <strong>Clearers</strong> – Tasked with reviewing and approving these Checks to ensure compliance with
                regulatory and internal conflict policies.
              </li>
            </ul>
          </div>

          {/* My Role & Impact */}
          <div>
            <p className="text-gray-800 font-bold text-[14px]">My Role & Impact:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li className="text-gray-800 font-medium text-xs">
                Conducted user research to understand pain points for both <strong>Bankers and Clearers,</strong> improving
                their workflow efficiency.
              </li>
              <li className="text-gray-800 font-medium text-xs">
                Redesigned the system's <strong>interface and experience,</strong> making it more intuitive and reducing
                friction in deal submissions and approvals.
              </li>
              <li className="text-gray-800 font-medium text-xs">
                Streamlined processes to enhance <strong>compliance accuracy and speed,</strong> ensuring smoother operations
                for high-stakes financial transactions.
              </li>
            </ul>
          </div>

          <p className="text-gray-800 font-medium text-xs">
            The redesigned CARS significantly improved <strong>usability, accuracy, and processing speed,</strong> enabling
            Goldman Sachs' deal teams to operate with greater confidence and efficiency.
          </p>

          <p className="text-gray-400 font-medium text-xs">Note: No designs can be shared due to NDA.</p>
        </div>
      </div>
    </div>
  );
}