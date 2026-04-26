"use client";

import { useState, useRef, useEffect } from "react";
import { Star } from "lucide-react";

export default function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [form, setForm] = useState({ name: "", text: "" });
  const [sent, setSent] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const submitReview = async (e: any) => {
    e.preventDefault();

    await fetch("/send-review.php", {
      method: "POST",
      body: JSON.stringify({ ...form, rating }),
    });

    setSent(true);
  };

  return (
    <section
      id="add-review"
      ref={sectionRef}
      className="py-20 bg-[#1a1a1a] overflow-hidden"
    >
      <div className="max-w-xl mx-auto px-4">

        <h2
          className={`
            text-3xl font-bold text-white mb-8 transition-all duration-700
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          Оставить отзыв
        </h2>

        {sent ? (
          <p
            className={`
              text-[#c8f03c] text-lg font-semibold transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-4"}
            `}
          >
            Спасибо! Ваш отзыв отправлен на модерацию.
          </p>
        ) : (
          <form
            onSubmit={submitReview}
            className={`
              space-y-6 transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-4"}
            `}
          >

            <div>
              <label className="text-white/60 text-sm">Ваше имя *</label>
              <input
                required
                className="w-full bg-[#252525] text-white p-3 rounded-xl mt-1"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="text-white/60 text-sm">Рейтинг *</label>
              <div className="flex gap-2 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    onClick={() => setRating(i + 1)}
                    className={`w-7 h-7 cursor-pointer transition ${
                      i < rating ? "text-[#c8f03c] fill-[#c8f03c]" : "text-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-white/60 text-sm">Отзыв *</label>
              <textarea
                required
                className="w-full bg-[#252525] text-white p-3 rounded-xl mt-1 min-h-[120px]"
                onChange={(e) => setForm({ ...form, text: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#c8f03c] text-[#1a1a1a] py-4 rounded-xl font-semibold hover:bg-[#d4f55c] transition-all hover:scale-105"
            >
              Отправить
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
