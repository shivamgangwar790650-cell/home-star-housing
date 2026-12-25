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

  // Professionally scaled navbar logo with crisp alignment
  return (
    <div className={`flex flex-col items-center justify-center shrink-0 py-1 ${className}`}>
      <img
        src="/logo.png"
        alt="Home Star Housing India Pvt. Ltd."
        className="h-16 md:h-[76px] w-auto max-w-[260px] object-contain"
      />
      <span className="text-[9px] md:text-[10px] font-bold tracking-[0.22em] text-[#B8902E] uppercase leading-none -mt-1">
        A Unit of Richa Lifestyle
      </span>
    </div>
  );
}