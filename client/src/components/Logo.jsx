import React from "react";

export default function Logo({ variant = "nav", className = "" }) {
  if (variant === "hero") {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="bg-white p-4 rounded-2xl shadow-lg">
          <img
            src="/logo.jpeg"
            alt="Home Star Housing India Pvt. Ltd."
            className="h-32 sm:h-40 md:h-48 w-auto object-contain mx-auto"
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

  // Professional oversized navbar logo (scales cleanly inside h-24 navbar without breaking layout)
  return (
    <div className={`flex items-center shrink-0 overflow-hidden h-20 md:h-24 ${className}`}>
      <img
        src="/logo.png"
        alt="Home Star Housing India Pvt. Ltd."
        className="h-20 md:h-24 w-auto object-contain scale-110 origin-left"
      />
    </div>
  );
}