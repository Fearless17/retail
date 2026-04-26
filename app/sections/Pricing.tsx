"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ArrowRight,
  Building,
  Building2,
  Briefcase,
} from "lucide-react";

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
      { threshold: 0.2 },
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, show };
}

export default function Pricing() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();
  const headerSub = useScrollReveal();

  const plans = [
    {
      name: "Аудит 1 объекта",
      icon: Building,
      description: "Обследование 1 магазина или склада",
      features: [
        "Анализ существующих систем безопасности",
        "Отчет с рекомендациями",
        "Срок выполнения: 3–5 дней",
      ],
      price: "от 50000 ₽",
      popular: false,
    },
    {
      name: "Комплексный аудит",
      icon: Building2,
      description: "Аудит 3–5 объектов",
      features: [
        "Единая система рекомендаций",
        "Сравнительный анализ",
        "Срок выполнения: 2–3 недели",
      ],
      price: "от 150000 ₽",
      popular: true,
    },
    {
      name: "Полное ведение",
      icon: Briefcase,
      description: "Полное ведение проекта",
      features: [
        "Еженедельные отчеты",
        "Координация всех участников",
        "Гарантия результата",
      ],
      price: "по договоренности",
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-[#c8f03c] to-transparent" />
      </div>

      {/* Vertical text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
          СТОИМОСТЬ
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
              стоимость услуг
            </p>

            <h2
              ref={headerH.ref}
              className={`
                text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight
                transition-all duration-700 delay-100
                ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Цены на аудит
              <span className="text-white/60"> в области безопасности</span>
            </h2>

            <p
              ref={headerSub.ref}
              className={`
                text-white/60 text-lg mt-4 max-w-2xl mx-auto transition-all duration-700 delay-150
                ${headerSub.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Прозрачное ценообразование с учетом специфики вашего бизнеса
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan, index) => {
              const card = useScrollReveal();

              // 3D + rotate + scale + translate
              const animation = card.show
                ? "opacity-100 translate-y-0 rotate-0 scale-100"
                : "opacity-0 translate-y-10 rotate-[6deg] scale-90";

              return (
                <div
                  key={index}
                  ref={card.ref}
                  className={`
                    group relative p-8 rounded-3xl border transition-all duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)]
                    hover:-translate-y-2
                    ${
                      plan.popular
                        ? "bg-[#c8f03c] border-[#c8f03c]"
                        : "bg-[#252525] border-white/5 hover:border-[#c8f03c]/30"
                    }
                    ${animation}
                  `}
                  style={{
                    transitionDelay: `${200 + index * 150}ms`,
                    transformOrigin: "center bottom",
                  }}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#1a1a1a] rounded-full">
                      <span className="text-[#c8f03c] text-sm font-semibold">
                        Популярное
                      </span>
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                      plan.popular ? "bg-[#1a1a1a]/20" : "bg-[#c8f03c]/10"
                    }`}
                  >
                    <plan.icon
                      className={`w-7 h-7 ${
                        plan.popular ? "text-[#1a1a1a]" : "text-[#c8f03c]"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <h3
                    className={`text-xl font-bold mb-2 ${
                      plan.popular ? "text-[#1a1a1a]" : "text-white"
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={`text-sm mb-6 ${
                      plan.popular ? "text-[#1a1a1a]/70" : "text-white/50"
                    }`}
                  >
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <span
                      className={`text-3xl font-bold ${
                        plan.popular ? "text-[#1a1a1a]" : "text-[#c8f03c]"
                      }`}
                    >
                      {plan.price}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                            plan.popular ? "text-[#1a1a1a]" : "text-[#c8f03c]"
                          }`}
                        />
                        <span
                          className={`text-sm ${
                            plan.popular ? "text-[#1a1a1a]/80" : "text-white/70"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
<a
  href="#contact"
  className={`
    relative overflow-hidden group
    w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold transition-all
    ${plan.popular
      ? "bg-[#1a1a1a] text-[#c8f03c] hover:bg-[#252525]"
      : "bg-[#c8f03c] text-[#1a1a1a] hover:bg-[#e8ff9c]"
    }
  `}
>
  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700"></span>

  <span className="relative z-10">Заказать</span>
  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-all duration-300" />
</a>

                </div>
              );
            })}
          </div>

          {/* Note */}
          <div
            className={`
              mt-12 text-center transition-all duration-700 delay-500
              ${headerSub.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
          >
            <p className="text-white/40 text-sm">
              * Окончательная стоимость обсуждается после первичной консультации
              и зависит от сложности объекта и объёма работ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
