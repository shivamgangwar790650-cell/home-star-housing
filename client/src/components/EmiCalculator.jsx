import React, { useState, useMemo } from "react";
import { Calculator, MessageCircle } from "lucide-react";

const WHATSAPP_NUM = "918178799197";
const INR = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = years * 12;
    if (r === 0) {
      const m = principal / n;
      return { emi: m, totalInterest: 0, totalPayment: principal };
    }
    const factor = Math.pow(1 + r, n);
    const m = (principal * r * factor) / (factor - 1);
    const total = m * n;
    return {
      emi: m,
      totalInterest: total - principal,
      totalPayment: total,
    };
  }, [principal, rate, years]);

  const waText = encodeURIComponent(
    `Hi, I calculated a home loan EMI of ${INR(emi)}/month for ${INR(principal)} at ${rate}% for ${years} years. Please assist with financing options.`
  );

  return (
    <section id="emi-calculator" className="py-16 bg-[#faf8f3] border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] uppercase text-[#B8902E]">
            <Calculator className="w-3.5 h-3.5" /> Home Loan Planner
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143D2B] mt-2">
            Calculate your monthly EMI
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Adjust loan amount, interest rate, and tenure to estimate your monthly payment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 bg-white rounded-3xl border border-[#e5dec9] shadow-sm p-6 sm:p-8">
          <div className="lg:col-span-3 space-y-6">
            <div>
              <div className="flex justify-between text-sm font-semibold text-[#143D2B] mb-2">
                <label>Loan Amount</label>
                <span className="text-[#B8902E]">{INR(principal)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={30000000}
                step={100000}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full accent-[#143D2B] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>₹5 Lakh</span>
                <span>₹3 Crore</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#143D2B] mb-2">
                <label>Interest Rate (% p.a.)</label>
                <span className="text-[#B8902E]">{rate}%</span>
              </div>
              <input
                type="range"
                min={6.5}
                max={14}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-[#143D2B] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>6.5%</span>
                <span>14%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#143D2B] mb-2">
                <label>Loan Tenure (Years)</label>
                <span className="text-[#B8902E]">{years} Years</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-[#143D2B] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>5 Years</span>
                <span>30 Years</span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400">
              Indicative calculation only. Actual bank terms, processing fees, and interest rates may vary.
            </p>
          </div>

          <div className="lg:col-span-2 bg-[#143D2B] text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C69C3D] font-bold">
                Estimated Monthly EMI
              </p>
              <p className="text-3xl sm:text-4xl font-extrabold mt-2 text-white">
                {INR(emi)}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-emerald-100/80">Principal Amount</span>
                  <span className="font-semibold">{INR(principal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-100/80">Total Interest</span>
                  <span className="font-semibold">{INR(totalInterest)}</span>
                </div>
                <div className="flex justify-between border-t border-white/15 pt-3 text-base">
                  <span className="text-[#C69C3D] font-semibold">Total Repayment</span>
                  <span className="font-bold">{INR(totalPayment)}</span>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUM}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full bg-[#C69C3D] text-[#143D2B] font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#b58c2e] transition"
            >
              <MessageCircle className="w-4 h-4" /> Discuss Financing on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
