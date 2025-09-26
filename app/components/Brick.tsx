"use client";

import { useState } from "react";
import Image from "next/image";
import { MdKeyboardArrowRight, MdClose } from "react-icons/md";

export default function BRCKExperience() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const expImages = ["/br.jpg", "/brkk.jpg", "/bb.jpg", "/bbb.jpg"];

  const nextImage = (totalImages: number) => {
    setCurrentSlide((prev) => (prev + 1) % totalImages);
  };

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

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
        {/* Logo, Company Name, and Year */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Image
              src="/brk.png"
              alt="BRCK Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="text-gray-800 text-[14px] font-extrabold flex items-center gap-2">
              BRCK
              <img src="/dot.png" alt="dot" className="w-4 h-4 rounded-full object-cover" />
            </h2>
          </div>
          <p className="text-gray-800 font-bold text-[14px] leading-[18px] tracking-normal">March 2018 - October 2020</p>
        </div>

        {/* Dates and Role */}
        <div className="space-y-4">
          <p className="text-gray-500 font-medium text-xs">
            Role: <span className="font-medium text-gray-800">UI/UX Designer</span>
          </p>
          <p className="text-gray-800 font-medium text-xs">
            <span className="text-gray-500">Task:</span> Designing Digital Experiences Across Mobile, Web, and Internal Systems.
          </p>
          <p className="text-gray-800 font-medium text-xs">
            I collaborated with researchers, designers, and front-end developers, reporting to the Creative Director, to
            design mobile apps, internal systems, websites, and brand collateral. Beyond design, I tested implementations
            and worked closely with developers to ensure a polished final product.
          </p>
        </div>

        {/* Image Slider */}
        <div className="w-full max-w-3xl mx-auto mb-4 relative">
          <div
            className="relative mt-4 w-[486px] bg-sky-900 rounded-t-lg cursor-pointer mx-auto"
            onClick={openModal}
            style={{ height: "280px" }}
          >
            <div
              className="relative overflow-hidden rounded-md mx-auto"
              style={{
                width: "440px",
                height: "248px",
                position: "absolute",
                top: "36px",
                left: "23px",
              }}
            >
              <Image
                src={expImages[currentSlide]}
                alt="Experience Image"
                width={440}
                height={248}
                className="object-cover absolute top-0 left-0"
              />
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage(expImages.length);
              }}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
              aria-label="Next image"
            >
              <MdKeyboardArrowRight className="text-3xl" />
            </button>
          </div>
        </div>
      </div>

      {/* Full Screen Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="relative w-full max-w-2xl mx-auto h-auto max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 bg-white rounded-full p-2 z-10 shadow-lg"
              aria-label="Close modal"
            >
              <MdClose className="text-black text-2xl" />
            </button>
            <div className="w-full h-full overflow-hidden">
              <Image
                src={expImages[currentSlide]}
                alt={`Experience Image ${currentSlide + 1}`}
                width={1200}
                height={800}
                className="object-contain rounded-lg"
              />
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage(expImages.length);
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