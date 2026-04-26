"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  Search,
  Lightbulb,
  Settings,
  Rocket,
  Headphones,
} from "lucide-react";

// Хук для появления при скролле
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

export default function Process() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();

  const steps = [
    { number: "01", title: "Консультация", description: "Бесплатная первичная консультация и определение задач", icon: MessageSquare },
    { number: "02", title: "Анализ", description: "Глубокое изучение объекта и рисков", icon: Search },
    { number: "03", title: "Стратегия", description: "Разработка стратегии безопасности", icon: Lightbulb },
    { number: "04", title: "Подбор инфраструктуры", description: "Согласование проекта по внедрению технических средств безопасности", icon: Settings },
    { number: "05", title: "Внедрение", description: "Реализация технических и организационных решений", icon: Rocket },
    { number: "06", title: "Поддержка", description: "Сопровождение и оптимизация системы", icon: Headphones },
  ];

  return (
    <section
      id="process"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#c8f03c]/5 rounded-full blur-3xl" />
      </div>

      {/* Vertical text */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
          ПРОЦЕСС РАБОТЫ
        </p>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="mb-16 lg:mb-20 text-center">
            <p
              ref={headerP.ref}
              className={`
                text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4
                transition-all duration-700
                ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              процесс работы
            </p>

            <h2
              ref={headerH.ref}
              className={`
                text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight
                transition-all duration-700 delay-100
                ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Системный подход
              <span className="text-white/60"> к обеспечению безопасности</span>
            </h2>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, index) => {
              const card = useScrollReveal();

              // направление вылета
              const direction =
                index % 2 === 0
                  ? "-translate-x-16" // слева
                  : "translate-x-16";  // справа

              return (
                <div
                  key={index}
                  ref={card.ref}
                  className={`
                    group relative p-8 bg-[#252525] rounded-3xl border border-white/5 
                    hover:border-[#c8f03c]/30 transition-all duration-500

                    transition-all duration-700
                    ${card.show ? "opacity-100 translate-x-0" : `opacity-0 ${direction}`}
                  `}
                  style={{ transitionDelay: `${100 + index * 120}ms` }}
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-2 w-12 h-12 bg-[#c8f03c] rounded-xl flex items-center justify-center">
                    <span className="text-[#1a1a1a] font-bold text-lg">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 bg-[#c8f03c]/10 rounded-2xl flex items-center justify-center mb-6 mt-4 group-hover:bg-[#c8f03c]/20 transition-colors">
                    <step.icon className="w-7 h-7 text-[#c8f03c]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#c8f03c] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-white/60 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Connector */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/2 w-8 h-px bg-white/10">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#c8f03c] rounded-full" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
