import React from "react";

export default function Logo({ variant = "nav", className = "" }) {
  if (variant === "hero") {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="bg-transparent p-0">
          <img
            src="/logo.png"
            alt="Home Star Housing India Pvt. Ltd."
            className="h-36 sm:h-44 md:h-56 w-auto object-contain mx-auto"
          />
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-block bg-white p-2.5 rounded-xl shadow-sm ${className}`}>
        <img
          src="/logo.png"
          alt="Home Star Housing India Pvt. Ltd."
          className="h-16 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 shrink-0 max-h-full ${className}`}>
      <img
        src="/logo.png"
        alt="Home Star Housing India Pvt. Ltd."
        className="h-16 md:h-20 max-h-full w-auto object-contain"
      />
      <div className="hidden sm:flex flex-col leading-tight">
        <span className="font-serif text-xl md:text-2xl font-bold tracking-wide text-[#143D2B]">
          HOME STAR
        </span>
        <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.2em] text-[#B8902E] uppercase">
          Housing India Pvt. Ltd.
        </span>
      </div>
    </div>
  );
}