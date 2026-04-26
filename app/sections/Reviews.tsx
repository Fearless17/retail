"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

type Review = {
  name: string;
  rating: number;
  text: string;
};

export default function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);

  // refs для карточек
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);

  useEffect(() => {
    fetch("/reviews.json")
      .then((res) => res.json())
      .then((data: Review[]) => {
        setReviews(data);
        setVisibleCards(new Array(data.length).fill(false));
      });
  }, []);

  // анимация заголовка и кнопки
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // простая анимация карточек
  useEffect(() => {
    if (cardRefs.current.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              const updated = [...prev];
              updated[index] = true;
              return updated;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => ref && observer.observe(ref));

    return () => observer.disconnect();
  }, [reviews]);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <h2
            className={`
              text-4xl sm:text-5xl font-bold text-white mb-12
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            Отзывы клиентов
          </h2>

          {/* Reviews grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div
                key={i}
                data-index={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`
                  bg-[#252525] p-6 rounded-2xl border border-white/5
                  transition-all duration-700 ease-out

                  opacity-0 translate-y-4
                  ${visibleCards[i] ? "opacity-100 translate-y-0" : ""}
                `}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 text-[#c8f03c] fill-[#c8f03c]"
                    />
                  ))}
                </div>

                <p className="text-white/80 mb-4">{review.text}</p>

                <p className="text-white font-semibold">{review.name}</p>
              </div>
            ))}
          </div>

          {/* Button — НЕ ТРОГАЛ */}
          <div
            className={`
              text-center mt-12 transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0 delay-[700ms]" : "opacity-0 translate-y-4"}
            `}
          >
            <a
              href="#add-review"
              className="inline-block bg-[#c8f03c] text-[#1a1a1a] px-8 py-4 rounded-xl font-semibold hover:bg-[#d4f55c] transition-all hover:scale-105"
            >
              Оставить отзыв
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
