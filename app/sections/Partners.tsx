"use client";

import { useEffect, useRef, useState } from "react";
import { Handshake } from "lucide-react";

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
      { threshold: 0.2 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, show };
}

export default function Partners() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();
  const marquee = useScrollReveal();
  const cta = useScrollReveal();

  const partners = [
    {
      name: "ОП Медведь",
      logo: "/images/medved.svg",
      category: "Физическая охрана",
      services: ["Охрана торговых залов", "Защита складских помещений", "Контроль доступа"],
    },
    {
      name: "ГК Ратель Групп",
      logo: "/images/ratel.png",
      category: "Физическая охрана и безопасность",
      services: ["Профессиональная физическая охрана", "Системы тревожной сигнализации", "Патрулирование"],
    },
    {
      name: "СВС Проект",
      logo: "/images/svs.svg",
      category: "Видеонаблюдение",
      services: ["Современные технологии видеонаблюдения", "Системы аналитики", "Монтаж и обслуживание"],
    },
    {
      name: "ССБ",
      logo: "/images/ssb.svg",
      category: "Системы безопасности",
      services: ["Современные системы безопасности", "СКУД", "Охранная сигнализация"],
    },
    {
      name: "IIant",
      logo: "/images/ilant.png",
      category: "Интеллектуальные системы",
      services: ["Интеллектуальные системы безопасности", "AI-аналитика", "Интеграция систем"],
    },
    {
      name: "Торес",
      logo: "/images/tores.png",
      category: "Комплексные решения",
      services: ["Комплексные решения безопасности", "Проектирование", "Внедрение"],
    },
    {
      name: "ДК СП",
      logo: "/images/dksp.png",
      category: "Антикражные системы",
      services: ["Антикражные ворота и рамки", "Системы защиты товаров", "AM-этикетки"],
    },
    {
      name: "Intellect",
      logo: "/images/intellect.svg",
      category: "Видеоаналитика",
      services: ["Системы видеоаналитики", "Распознавание лиц", "Анализ поведения"],
    },
  ];

  return (
    <section
      id="partners"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-[#c8f03c] to-transparent" />
      </div>

      {/* Vertical decorative text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
          ПАРТНЕРЫ
        </p>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <div className="mb-16 lg:mb-20">
            <p
              ref={headerP.ref}
              className={`
                text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4
                transition-all duration-700
                ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              сотрудничество
            </p>

            <h2
              ref={headerH.ref}
              className={`
                text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight
                transition-all duration-700 delay-100
                ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Сотрудничаю с проверенными
              <span className="text-white/60"> лидерами в своих сегментах</span>
            </h2>
          </div>

          {/* Partners Marquee */}
          <div
            ref={marquee.ref}
            className={`
              relative overflow-hidden py-4 transition-all duration-700
              ${marquee.show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"}
            `}
          >
            <div
              className="flex gap-6 animate-marquee whitespace-nowrap"
              style={{ animationPlayState: marquee.show ? "running" : "paused" }}
            >
              {partners.concat(partners).map((partner, index) => (
                <div
                  key={index}
                  className="min-w-[180px] bg-[#252525] rounded-2xl border border-white/5 p-5 flex-shrink-0 hover:border-[#c8f03c]/30 transition-all text-center"
                >
                  <div className="h-12 mb-3 flex items-center justify-center bg-white/5 rounded-xl p-2">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <h3 className="text-white font-semibold text-sm text-center">
                    {partner.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            ref={cta.ref}
            className={`
              mt-12 lg:mt-16 text-center transition-all duration-700 delay-300
              ${cta.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
          >
            <div className="inline-flex items-center gap-3 p-6 bg-[#252525] rounded-2xl border border-white/5">
              <Handshake className="w-8 h-8 text-[#c8f03c]" />
              <p className="text-white/80">
                Открыт к новым партнерствам для комплексных решений по безопасности
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
