"use client";

import { useState } from "react";
import Image from "next/image";
import { MdKeyboardArrowRight, MdClose } from "react-icons/md";

export default function IMSGlobalExperience() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const exp = {
    images: ["/IMS1.png", "/ims2.png", "/ims3.png"],
  };

  const nextImage = (totalImages: number) => {
    setCurrentSlide((prev) => (prev + 1) % totalImages); // Loop through images
  };

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="w-full py-4 px-6 md:py-10 lg:px-16 xl:px-68 2xl:px-72 flex flex-col relative max-w-screen-2xl">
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
      <div className="flex-1 max-w-3xl">
        {/* Logo, Company Name, and Year */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Image
              src="/venture.png" // Renamed to avoid spaces
              alt="IMS Global Ventures Logo"
              width={50}
              height={50}
              className="object-contain bg-gray-100"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold flex gap-1.5 items-center">
              IMS Global Ventures
              <Image src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover"  height={4} width={4}/>
            </h2>
          </div>
          <p className="text-gray-800 font-bold text-[14px] leading-[18px] tracking-normal">Oct 2020 - Jun 2021</p>
        </div>

        {/* Image Slider with ">" icon for navigation */}
        <div className="w-full max-w-3xl mb-4 relative">
          {/* Image Display with Blue Background - Clickable */}
          <div
            className="relative mt-4 w-[486px] bg-sky-900 rounded-t-lg cursor-pointer"
            onClick={openModal}
            style={{ height: "280px" }}
          >
            {/* Image container */}
            <div
              className="relative overflow-hidden rounded-md"
              style={{
                width: "440px",
                height: "248px",
                position: "absolute",
                top: "37px",
                left: "23px",
              }}
            >
              <Image
                src={exp.images[currentSlide]}
                alt="Experience Image"
                width={440}
                height={248}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage(exp.images.length);
              }}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
              aria-label="Next image"
            >
              <MdKeyboardArrowRight className="text-3xl" />
            </button>
          </div>
        </div>

        {/* Text Content Below the Image Carousel */}
        <div className="space-y-4 max-w-3xl">
          <p className="text-gray-500 font-medium text-xs">
            Role: <span className="font-medium text-gray-800">Senior Product Designer</span>
          </p>
          <p className="text-gray-800 font-medium text-xs">
            As a Senior Product Designer contracted through <strong>Andela,</strong> I was tasked with designing a <br />
            <strong>mobile wallet</strong> aimed at streamlining fare payments and digitizing South Africa&apos;s public
            transport system.
          </p>
          <div className="space-y-2">
            <p className="text-gray-800 text-sm font-semibold">Project Overview</p>
            <p className="text-gray-800 font-medium text-xs">
              The goal was to create a <strong>seamless payment experience</strong> for commuters while improving <br />
              transparency and efficiency for taxi operators. Key features included:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-800 text-xs font-medium">
              <li>
                <strong>Mobile Wallet</strong> - Enabling users to easily pay for fares and other bills.
              </li>
              <li>
                <strong>Taxi Tracking System</strong> - Digitizing public transport by monitoring taxis, their saccos, <br />
                owners, and conductors.
              </li>
              <li>
                <strong>Tap-to-Pay System</strong> - Using an installed device in taxis, allowing commuters to tap their  <br />
                phones at the start and end of a journey for automatic fare deduction based on distance <br /> traveled.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-gray-800 text-xs font-semibold">My Approach:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-800 text-xs font-medium">
              <li>
                Conducted <strong>desk research</strong> and <strong>user interviews</strong> to understand pain points and
                behavior.
              </li>
              <li>
                Created <strong>User Stories</strong> and structured the <strong>Information Architecture</strong> for an
                intuitive <br /> experience.
              </li>
              <li>Designed a seamless interface for both commuters and transport operators.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-gray-800 text-xs font-semibold">Deliverables</p>
            <p className="text-gray-800 font-medium text-xs">The final solution included:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-800 text-xs font-medium">
              <li>
                <strong>Mobile App</strong> - Enabling easy fare payments and tracking.
              </li>
              <li>
                <strong>Admin Dashboard</strong> - Providing taxi operators and regulators with real-time insights.
              </li>
              <li>
                <strong>Website</strong> - Designed for both desktop and responsive mobile experiences.
              </li>
            </ul>
            <p className="text-gray-800 font-medium text-xs">
              This project not only improved convenience for commuters but also introduced transparency <br /> and efficiency to
              South Africa&apos;s public transport system.
            </p>
          </div>
        </div>
      </div>

      {/* Modal for Full-Screen Image View */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="relative w-full max-w-2xl mx-auto h-auto max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 bg-white rounded-full p-2 z-10 shadow-lg"
              aria-label="Close modal"
            >
              <MdClose className="text-black text-2xl" />
            </button>

            {/* Image */}
            <div className="w-full h-full overflow-hidden">
              <Image
                src={exp.images[currentSlide]}
                alt="Experience Image"
                width={1200}
                height={800}
                className="rounded-lg object-contain"
              />
            </div>

            {/* Next button in modal */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage(exp.images.length);
              }}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg"
              aria-label="Next image"
            >
              <MdKeyboardArrowRight className="text-black text-3xl" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}