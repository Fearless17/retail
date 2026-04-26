"use client";

import { useEffect, useRef, useState } from "react";

// Универсальный хук для появления при скролле
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShow(true);
        else setShow(false);
      },
      { threshold: 0.2 },
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, show };
}

export default function LeadMagnet() {
  const block = useScrollReveal();
  const button = useScrollReveal();

  return (
    <section className="py-20 bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#c8f03c]/5 to-transparent pointer-events-none" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          <div
            ref={block.ref}
            className={`
              bg-[#252525] border border-white/10 rounded-2xl p-8 md:p-12 
              flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-xl w-full
              transition-all duration-700
              ${block.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            {/* Text */}
            <div className="max-w-3xl">
              <div className="inline-block px-3 py-1 bg-[#c8f03c]/20 text-[#c8f03c] text-xs font-semibold rounded-full mb-4">
                Бесплатно
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                10 точек риска в вашем магазине
              </h3>

              <p className="text-white/70 text-sm md:text-base leading-relaxed">
                Получите чек-лист эксперта: 10 уязвимостей, которые встречаются
                в большинстве торговых объектов, и способы устранения своими
                силами — без затрат на консультанта.
              </p>
            </div>

            {/* CTA */}
            <div
              ref={button.ref}
              className={`
    transition-all duration-700
    ${button.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
  `}
            >
              <a
                href="/checklist.pdf"
                download="10-tochki-riska.pdf"
                className="
      relative overflow-hidden group
      px-8 py-4 bg-[#c8f03c] text-black font-semibold rounded-xl whitespace-nowrap
      transition-all duration-500
      hover:scale-[1.03] active:scale-[0.97]
    "
              >
                {/* ВОЛНА */}
                <span
                  className="
        absolute left-0 top-1/2 -translate-y-1/2
        h-[160%] w-[40%]
        bg-gradient-to-r from-white/0 via-white/25 to-white/0
        opacity-0 group-hover:opacity-100
        -translate-x-full group-hover:translate-x-[250%]
        transition-all duration-[900ms] ease-out
        pointer-events-none
        rounded-full blur-md
      "
                />

                <span className="relative z-10">Получить PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
