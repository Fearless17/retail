"use client";

import { useEffect, useRef, useState } from "react";
import { Search, Shield, Cpu, Award, TrendingDown } from "lucide-react";

// Универсальный хук для появления при скролле
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShow(true);
        else setShow(false); // ← чтобы при скролле вверх снова появлялось
      },
      { threshold: 0.2 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, show };
}

export default function About() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();
  const photo = useScrollReveal();
  const textBlock = useScrollReveal();
  const achievements = useScrollReveal();

  const stats = [
    { value: "200M₽", label: "суммарная экономия" },
    { value: "450+", label: "магазинов под управлением" },
    { value: "250M₽", label: "годовой бюджет безопасности" },
    { value: "0.18%", label: "уровень потерь после оптимизации" },
  ];

  const expertise = [
    { icon: TrendingDown, title: "Loss Prevention", desc: "Предотвращение потерь" },
    { icon: Search, title: "Внутренний аудит", desc: "Выявление зон риска" },
    { icon: Shield, title: "Anti-Fraud", desc: "Противодействие мошенничеству" },
    { icon: Cpu, title: "Технологии", desc: "RFID, видеонаблюдение, СКУД, AI" },
  ];

  return (
    <section
      id="about"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-[#c8f03c] to-transparent" />
      </div>

      {/* Vertical decorative text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
          ЭКСПЕРТ ПО БЕЗОПАСНОСТИ
        </p>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <div className="mb-16 lg:mb-20">
            <p
              ref={headerP.ref}
              className={`
                text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4 transition-all duration-700
                ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              обо мне
            </p>

            <h2
              ref={headerH.ref}
              className={`
                text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight transition-all duration-700 delay-100
                ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Эксперт в области безопасности
              <span className="text-white/60"> и предотвращения потерь компаний</span>
            </h2>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20 lg:mb-24">

            {/* Left - Photo */}
            <div
              ref={photo.ref}
              className={`
                flex flex-col items-center gap-4 relative transition-all duration-700 delay-200
                ${photo.show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}
              `}
            >
              <div className="relative aspect-[3/4] max-w-[400px] mx-auto lg:mx-0 rounded-3xl overflow-hidden">
                <img
                  src="/images/vadim.jpg"
                  alt="Елисеев Вадим - Эксперт по безопасности"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="bg-[#c8f03c] rounded-2xl p-4 shadow-2xl hidden lg:block">
                <p className="text-4xl font-black text-[#1a1a1a]">21+</p>
                <p className="text-[#1a1a1a]/70 text-sm font-medium">год в ритейле</p>
              </div>
            </div>

            {/* Right - Text Content */}
            <div
              ref={textBlock.ref}
              className={`
                transition-all duration-700 delay-300
                ${textBlock.show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}
              `}
            >
              <p className="text-white/80 text-lg lg:text-xl leading-relaxed mb-6">
                Вадим Елисеев — эксперт в области безопасности и предотвращения потерь
                в ритейле с опытом более{" "}
                <span className="text-[#c8f03c] font-semibold">21 года</span> в международных компаниях (UNIQLO, Inditex, JamilCo, OBI).
              </p>

              <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-8">
                Специализация: комплексные системы безопасности, снижение потерь до
                0,18–0.35% при оптимизации затрат. 26 лет опыта в Fashion, DIY и FMCG.
                Построение систем безопасности, снижение потерь, автоматизация (CCTV,
                СКУД, RFID, AI).
              </p>

              {/* Expertise Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {expertise.map((item, index) => {
                  const block = useScrollReveal();
                  return (
                    <div
                      key={index}
                      ref={block.ref}
                      className={`
                        p-4 bg-[#252525] rounded-xl border border-white/5 hover:border-[#c8f03c]/30 transition-all duration-700
                        ${block.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                      `}
                    >
                      <item.icon className="w-6 h-6 text-[#c8f03c] mb-3" />
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <p className="text-white/50 text-xs">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => {
                  const block = useScrollReveal();
                  return (
                    <div
                      key={index}
                      ref={block.ref}
                      className={`
                        p-4 bg-[#252525] rounded-2xl border border-white/5 text-center transition-all duration-700
                        ${block.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                      `}
                    >
                      <p className="text-2xl font-bold text-[#c8f03c] mb-1">{stat.value}</p>
                      <p className="text-white/60 text-xs">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div
            ref={achievements.ref}
            className={`
              p-8 bg-gradient-to-br from-[#252525] to-[#1a1a1a] rounded-3xl border border-white/5 transition-all duration-700 delay-400
              ${achievements.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-[#c8f03c]" />
              <p className="text-white font-semibold text-xl">Ключевые достижения</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Специализируюсь на комплексных системах безопасности и снижении потерь в ритейле",
                "Прошёл путь от линейного специалиста до руководителя направления безопасности в крупнейших международных компаниях",
                "Глубокое понимание процессов Fashion, DIY и FMCG позволяет выстраивать системы безопасности, усиливающие бизнес",
                "Снизил уровень потерь с 3% до 0.18%, реализовал глобальный RFID‑проект в 3000 магазинов",
              ].map((text, i) => {
                const item = useScrollReveal();
                return (
                  <div
                    key={i}
                    ref={item.ref}
                    className={`
                      flex items-start gap-3 transition-all duration-700
                      ${item.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                    `}
                    style={{ transitionDelay: `${200 + i * 120}ms` }}
                  >
                    <div className="w-2 h-2 bg-[#c8f03c] rounded-full mt-2 flex-shrink-0" />
                    <p className="text-white/70">{text}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
