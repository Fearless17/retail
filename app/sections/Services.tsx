"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  UserSearch,
  FolderKanban,
  Users,
  Video,
  Lock,
  ArrowRight,
  ChevronRight,
  ListChecks,
  FileWarning,
  Gavel,
  SearchCheck,
  FileText,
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

export default function Services() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();

  const services = [
    {
      id: "consultation",
      title: "Консультация в области безопасности",
      description:
        "Комплексная проверка систем безопасности магазинов, складов, производственных площадок, БЦ и ТЦ",
      icon: ClipboardCheck,
      features: [
        "Анализ систем видеонаблюдения",
        "Проверка контроля доступа",
        "Оценка защищенности периметра",
        "Рекомендации по усилению безопасности",
      ],
    },
    {
      id: "counterparty",
      title: "Проверка контрагентов",
      description: "Комплексная Due Diligence проверка партнеров и поставщиков",
      icon: UserSearch,
      features: [
        "Анализ репутации контрагента",
        "Проверка судебной истории",
        "Анализ финансовой устойчивости",
        "Выявление конфликтов интересов",
      ],
    },
    {
      id: "project",
      title: "Ведение проектов в области безопасности и предотвращения потерь",
      description:
        "Полное сопровождение проектов по внедрению систем безопасности",
      icon: FolderKanban,
      features: [
        "Разработка концепции безопасности",
        "Координация подрядчиков",
        "Контроль качества работ",
        "Обучение персонала",
      ],
    },
    {
      id: "control",
      title: "Инвентаризационный контроль",
      description:
        "Анализ расхождений и методология",
      icon: ListChecks,
      features: [
        "Причины расхождений при инвентаризации",
        "Разработка методологии подсчёта",
        "Рекомендации по ускорению и точности",
        "Отчёт с планом мероприятий",
      ],
    },
    {
      id: "escort",
      title: "Сопровождение внутренних проверок",
      description:
        "Документирование фактов нарушений",
      icon: FileWarning,
      features: [
        "Хищения персоналом и сговор",
        "Мошенничество с возвратами и списаниями",
        "Организованные группы шоплифтеров",
        "Материалы для комиссии и руководства",
      ],
    },
    {
      id: "interaction",
      title: "Взаимодействие с правоохранительными органами",
      description:
        "Подготовка материалов и сопровождение",
      icon: Gavel,
      features: [
        "Формирование доказательной базы",
        "Заявления и документы для полиции",
        "Сопровождение на этапе следствия",
        "Взаимодействие со следователями",
      ],
    },
    {
      id: "checks",
      title: "Служебные проверки",
      description:
        "Утечки данных, саботаж, злоупотребления",
      icon: SearchCheck,
      features: [
        "Анализ инцидента и сбор фактуры",
        "Проверка действий сотрудников",
        "Оформление служебных актов",
        "Рекомендации по предотвращению",
      ],
    },
    {
      id: "dev",
      title: "Разработка внутренних документов по безопасности и предотвращению потерь",
      description:
        "Документы, которые реально работают",
      icon: FileText,
      features: [
        "Политика безопасности и LP",
        "Регламенты: приёмка, инвентаризация, касса",
        "Инструкции для охраны, кассиров, кладовщиков",
        "Готовый пакет документов",
      ],
    },
    // {
    //   id: "security",
    //   title: "Физическая охрана",
    //   description: "Ваши активы под профессиональной защитой",
    //   icon: Users,
    //   features: [
    //     "Лицензированная охрана объектов любой сложности",
    //     "Жесткий отбор сотрудников, регулярные ротации",
    //     "Ритейл, склады, производства, ТЦ, БЦ",
    //     "Контроль качества 24/7",
    //   ],
    // },
    // {
    //   id: "cctv",
    //   title: "Видеонаблюдение с аналитикой",
    //   description: "Превратите камеры в инструмент прибыли",
    //   icon: Video,
    //   features: [
    //     "Умное видеонаблюдение: сокращаем кражи на 95%",
    //     "Контроль персонала и анализ трафика клиентов",
    //     "Полный цикл — от аудита до внедрения",
    //     "Интеграция с AI-аналитикой",
    //   ],
    // },
    // {
    //   id: "access",
    //   title: "СКУД / Контроль доступа",
    //   description: "Закройте двери для рисков — откройте для своих",
    //   icon: Lock,
    //   features: [
    //     "Современные системы контроля доступа",
    //     "Разграничение зон доступа",
    //     "Прозрачная отчетность в один клик",
    //     "Для БЦ, складов и предприятий",
    //   ],
    // },
  ];

  return (
    <section
      id="services"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#252525]/50 to-transparent" />

      {/* Vertical decorative text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
          УСЛУГИ ПО БЕЗОПАСНОСТИ
        </p>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-16 lg:mb-20 text-center">
            <p
              ref={headerP.ref}
              className={`
                text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4 transition-all duration-700
                ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              услуги по безопасности
            </p>

            <h2
              ref={headerH.ref}
              className={`
                text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight transition-all duration-700 delay-100
                ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Комплексные решения
              <span className="text-white/60"> для защиты Вашего бизнеса</span>
            </h2>
          </div>

          {/* Services Grid */}
          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const card = useScrollReveal();

              // направление анимации
              const direction =
                index % 2 === 0
                  ? "-translate-x-10" // нечётные → слева
                  : "translate-x-10"; // чётные → справа

              return (
                <div
                  key={service.id}
                  ref={card.ref}
                  className={`
          group relative bg-[#252525] rounded-3xl overflow-hidden border border-white/5 
          hover:border-[#c8f03c]/30 transition-all duration-500 hover:-translate-y-2

          transition-all duration-700
          ${card.show ? "opacity-100 translate-x-0" : `opacity-0 ${direction}`}
        `}
                  style={{ transitionDelay: `${150 + index * 120}ms` }}
                >
                  {/* Header */}
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-14 h-14 bg-[#c8f03c]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#c8f03c]/20 transition-colors">
                        <service.icon className="w-7 h-7 text-[#c8f03c]" />
                      </div>
                      <ArrowRight className="w-6 h-6 text-white/30 group-hover:text-[#c8f03c] group-hover:translate-x-2 transition-all" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#c8f03c] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-white/50 text-sm mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="px-8 pb-8">
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-start gap-3 group/feature"
                        >
                          <ChevronRight className="w-5 h-5 text-[#c8f03c] mt-0.5 flex-shrink-0 opacity-0 group-hover/feature:opacity-100 transition-opacity" />
                          <p className="text-white/70 text-sm group-hover/feature:text-white transition-colors">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Special CTA */}
                  {service.id === "counterparty" && (
                    <div className="px-8 pb-8 mt-4">
                      <Link
                        href="/counterparty-check.html"
                        className="inline-flex items-center gap-2 bg-[#c8f03c] text-[#1a1a1a] px-5 py-3 rounded-full font-semibold text-sm hover:bg-[#d4f55c] transition-colors"
                      >
                        Гайд по проверке контрагента
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}

                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#c8f03c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
