import { useState } from 'react';

export default function Logo({ className = 'h-10' }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/logo.jpeg"
        alt="Home Star Housing India Pvt. Ltd."
        className={`${className} w-auto object-contain rounded`}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="w-9 h-9 rounded-lg bg-[#143d2b] border border-[#c69c3d] flex items-center justify-center text-[#c69c3d] font-bold text-lg">
        ★
      </div>
      <div className="leading-tight">
        <div className="text-sm font-extrabold tracking-wide text-[#143d2b]">HOME STAR</div>
        <div className="text-[10px] font-semibold tracking-widest text-[#c69c3d]">HOUSING PVT LTD</div>
      </div>
    </div>
  );
}
