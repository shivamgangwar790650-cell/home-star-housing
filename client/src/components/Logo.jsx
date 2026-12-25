import React from "react";

export default function Logo({ variant = "nav", className = "" }) {
  if (variant === "hero") {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="bg-white p-4 rounded-2xl shadow-lg">
          <img
            src="/logo.jpeg"
            alt="Home Star Housing India Pvt. Ltd."
            className="h-40 sm:h-48 md:h-56 w-auto object-contain mx-auto"
          />
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-block bg-white p-3 rounded-xl shadow-sm ${className}`}>
        <img
          src="/logo.png"
          alt="Home Star Housing India Pvt. Ltd."
          className="h-16 w-auto object-contain"
        />
      </div>
    );
  }

  // Navbar logo with "A Unit of Richa Lifestyle" tagline below
  return (
    <div className={`flex flex-col items-center justify-center shrink-0 leading-none ${className}`}>
      <img
        src="/logo.png"
        alt="Home Star Housing India Pvt. Ltd."
        className="h-20 md:h-22 w-auto object-contain"
      />
      <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.18em] text-[#B8902E] uppercase -mt-1">
        A Unit of Richa Lifestyle
      </span>
    </div>
  );
}