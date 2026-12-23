import React from "react";

export default function Logo({ variant = "nav", className = "" }) {
  if (variant === "hero") {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="bg-[#FBFBF9]/95 px-6 py-4 rounded-2xl shadow-xl border border-[#B8902E]/40">
          <img
            src="/logo.jpeg"
            alt="Home Star Housing India Pvt. Ltd."
            className="h-28 sm:h-36 md:h-44 w-auto object-contain mx-auto mix-blend-multiply"
          />
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-block bg-white p-2.5 rounded-xl shadow-sm ${className}`}>
        <img
          src="/logo.jpeg"
          alt="Home Star Housing India Pvt. Ltd."
          className="h-14 w-auto object-contain"
        />
      </div>
    );
  }

  // Default: proportional navbar logo constrained to fit strictly inside navbar
  return (
    <div className={`flex items-center gap-2.5 shrink-0 max-h-full ${className}`}>
      <img
        src="/logo.jpeg"
        alt="Home Star Housing India Pvt. Ltd."
        className="h-14 md:h-16 max-h-full w-auto object-contain mix-blend-multiply"
      />
      <div className="hidden sm:flex flex-col leading-tight">
        <span className="font-serif text-lg md:text-xl font-bold tracking-wide text-[#143D2B]">
          HOME STAR
        </span>
        <span className="text-[9px] md:text-[10px] font-semibold tracking-[0.2em] text-[#B8902E] uppercase">
          Housing India Pvt. Ltd.
        </span>
      </div>
    </div>
  );
}