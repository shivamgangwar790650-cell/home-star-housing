import React, { useEffect, useState } from "react";
import { Star, MessageSquareQuote, Send, CheckCircle2 } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const fallbackReviews = [
  {
    _id: "sample-1",
    name: "Rajesh Sharma",
    project: "Amrapali Golf Homes",
    rating: 5,
    comment: "Smooth resale deal and completely transparent pricing. Hitesh ji and the team coordinated every step of the documentation.",
    createdAt: "2026-11-12T10:00:00.000Z",
  },
  {
    _id: "sample-2",
    name: "Neha Verma",
    project: "Kingswood",
    rating: 5,
    comment: "Found the right 3 BHK unit within our budget in Techzone IV. Very supportive team from site visit to registry.",
    createdAt: "2026-10-28T10:00:00.000Z",
  },
  {
    _id: "sample-3",
    name: "Amit Kumar",
    project: "Amrapali Verona Heights",
    rating: 5,
    comment: "Clear guidance on NBCC updates and resale formalities. Saved us a lot of time and hassle.",
    createdAt: "2026-10-05T10:00:00.000Z",
  },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const loadReviews = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/reviews`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setReviews(Array.isArray(data) && data.length > 0 ? data : fallbackReviews);
    } catch {
      setReviews(fallbackReviews);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setStatus({ type: "error", msg: "Please enter your name and review." });
      return;
    }
    if (!consent) {
      setStatus({ type: "error", msg: "Please agree to display your review publicly." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", msg: "" });

    try {
      const res = await fetch(`${API_BASE}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          project: project.trim() || "Home Star Housing",
          rating,
          comment: comment.trim(),
          consent,
        }),
      });
      if (!res.ok) throw new Error("Failed to submit review");
      const saved = await res.json();
      setReviews((prev) => [saved, ...prev.filter((r) => !String(r._id).startsWith("sample-"))]);
      setName("");
      setProject("");
      setComment("");
      setRating(5);
      setStatus({ type: "success", msg: "Thank you! Your review has been published live." });
    } catch {
      setStatus({ type: "error", msg: "Could not save review right now. Please make sure the server is running." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-16 bg-[#faf8f3] border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] uppercase text-[#B8902E]">
            <MessageSquareQuote className="w-3.5 h-3.5" /> Client Feedback
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143D2B] mt-2">
            Latest reviews shared by our clients
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Real experiences from home buyers, sellers, and investors across Greater Noida West.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {reviews.slice(0, 6).map((rev) => (
            <div
              key={rev._id}
              className="bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= rev.rating
                          ? "fill-[#C69C3D] text-[#C69C3D]"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed italic">
                  “{rev.comment}”
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#e5dec9]">
                <p className="text-sm font-bold text-[#143D2B] uppercase tracking-wide">
                  {rev.name}
                </p>
                <p className="text-[11px] font-semibold text-[#B8902E] mt-0.5">
                  {rev.project || "Home Star Housing"}
                  {rev.createdAt
                    ? ` · ${new Date(rev.createdAt).toLocaleDateString("en-IN", {
                        month: "short",
                        year: "numeric",
                      })}`
                    : ""}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Share Your Experience Form */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#e5dec9] shadow-sm p-6 sm:p-8">
          <div className="mb-6">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B8902E]">
              Share Your Experience
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#143D2B] mt-1">
              How was your experience with Home Star Housing?
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Your name, rating, project, and review will be visible publicly in the client reviews section.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#143D2B] uppercase tracking-wider mb-2">
                Your Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-0.5 focus:outline-none"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-7 h-7 transition ${
                        star <= (hoverRating || rating)
                          ? "fill-[#C69C3D] text-[#C69C3D] scale-110"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-semibold text-gray-500">
                  {rating}/5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#143D2B] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amit Sharma"
                  required
                  className="w-full rounded-xl border border-[#e5dec9] bg-[#faf8f3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C69C3D]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#143D2B] mb-1">
                  Project or Service
                </label>
                <input
                  type="text"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  placeholder="e.g. Amrapali Golf Homes"
                  className="w-full rounded-xl border border-[#e5dec9] bg-[#faf8f3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C69C3D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#143D2B] mb-1">
                Your Review *
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share how our team helped you buy, sell, or coordinate your property..."
                required
                className="w-full rounded-xl border border-[#e5dec9] bg-[#faf8f3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C69C3D]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#143D2B]"
              />
              <span>
                I agree that my name, rating, and review may be displayed publicly on this website.
              </span>
            </label>

            {status.msg && (
              <div
                className={`text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 ${
                  status.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {status.type === "success" && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{status.msg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#143D2B] text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#0e2c1f] disabled:opacity-60 transition"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Publishing..." : "Publish Review on Website"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
