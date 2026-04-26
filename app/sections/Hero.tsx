"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Shield } from "lucide-react";
import RoleBlock from "./RoleBlock";


export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // PARALLAX BACKGROUND
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;

      const bgElement = heroRef.current.querySelector(
        ".hero-bg",
      ) as HTMLElement;
      if (bgElement) {
        bgElement.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // SCROLL REVEAL
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );

    if (heroRef.current) obs.observe(heroRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a1a1a]"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="hero-bg absolute inset-0 transition-transform duration-300 ease-out scale-110"
          style={{
            backgroundImage: 'url("/images/back.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/60 to-[#1a1a1a]" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 pt-20">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div
            className={`
              flex items-center gap-3 mb-8
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="w-12 h-12 bg-[#c8f03c] rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#1a1a1a]" />
            </div>
            <div>
              <p className="text-white font-semibold">Елисеев Вадим</p>
              <p className="text-white/60 text-sm">
                Консультация от Эксперта в области безопасности и предотвращения
                потерь
              </p>
            </div>
          </div>

          {/* Title */}
          <h1
            className={`
              text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "200ms" }}
          >
            Предотвращение
            <span className="text-[#c8f03c]"> превосходит</span>
            <br />
            реагирование
          </h1>

          {/* Subtitle */}
          <p
            className={`
              text-lg sm:text-xl text-white/70 max-w-2xl mb-8 leading-relaxed
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "350ms" }}
          >
            Комплекс мероприятий по безопасности Ритейла, Производства, Торговых
            центров, Бизнес-центров, Складских комплексов
          </p>
          {/* <div
            className={`
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "450ms" }}
          >
            <RoleBlock />
          </div> */}
          {/* Tags */}
          <div
            className={`
              flex flex-wrap gap-3 mb-10
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "450ms" }}
          >
            <span className="px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm">
              26 лет опыта
            </span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm">
              450+ магазинов
            </span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm">
              UNIQLO • Inditex • OBI
            </span>
          </div>

          {/* Stats */}
          <div
            className={`
              flex gap-8 mb-10
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "550ms" }}
          >
            <div>
              <p className="text-3xl lg:text-4xl font-bold text-[#c8f03c]">
                200M₽
              </p>
              <p className="text-white/60 text-sm">суммарная экономия</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl font-bold text-[#c8f03c]">
                0.18%
              </p>
              <p className="text-white/60 text-sm">уровень потерь</p>
            </div>
          </div>

          {/* CTA */}
          <div
            className={`
              flex flex-wrap gap-4
              transition-all duration-700
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "650ms" }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#c8f03c] text-[#1a1a1a] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#d4f55c] transition-all duration-300 hover:scale-105 group"
            >
              <span>Обсудить задачу</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              <span>Услуги</span>
            </a>
          </div>
        </div>

        {/* Contact Card */}
        <div
          className={`
            absolute bottom-8 right-4 sm:right-6 lg:right-12 xl:right-20 hidden lg:block
            transition-all duration-700
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
          style={{ transitionDelay: "800ms" }}
        >
          <div className="bg-[#252525]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <p className="text-white font-semibold mb-4">Контакты</p>

            <a
              href="tel:+79017795162"
              className="block text-[#c8f03c] text-xl font-bold mb-2 hover:underline"
            >
              +7 901 779-51-62
            </a>

            <a
              href="mailto:expert@argusprotect.ru"
              className="block text-white/60 text-sm hover:text-white transition-colors"
            >
              expert@argusprotect.ru
            </a>

            <a
              href="https://t.me/+R8e9gCZ7m_IzNTgy"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-white/60 text-sm hover:text-[#c8f03c] transition-colors mt-2"
            >
              Telegram канал →
            </a>
          </div>
        </div>
      </div>

      {/* Decorative vertical text */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="vertical-text text-white/10 text-xs tracking-[0.3em] font-medium">
          LOSS PREVENTION • SECURITY • RETAIL • RFID • CCTV
        </p>
      </div>
    </section>
  );
}
