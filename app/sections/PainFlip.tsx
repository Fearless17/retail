"use client";

import { useState, useEffect, useRef } from "react";
import {
  Briefcase,
  Building2,
  Shield,
  Search,
  ClipboardList,
  Scale,
  ArrowRight,
  X,
} from "lucide-react";

// Хук появления (как в Services)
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


const ICONS = [
  <Briefcase className="w-5 h-5 text-[#1a1a1a]" />,
  <Building2 className="w-5 h-5 text-[#1a1a1a]" />,
  <Shield className="w-5 h-5 text-[#1a1a1a]" />,
  <Search className="w-5 h-5 text-[#1a1a1a]" />,
  <ClipboardList className="w-5 h-5 text-[#1a1a1a]" />,
  <Scale className="w-5 h-5 text-[#1a1a1a]" />,
];

const DATA = [
  {
    front: `Служба безопасности есть — а результата не видно. Сколько я теряю на самом деле?`,
    bg: "#EAF3DE",
    role: "Собственник бизнеса",
    pains: [
      "Бюджет на безопасность растёт, уверенности в защите нет",
      "Подрядчики говорят общими словами — цифр ноль",
      "Не понимаю, как оценить то, что уже куплено",
    ],
    tags: [
      { n: "LP аудит объектов", x: 0 },
      { n: "Комплексный аудит сети", x: 0 },
      { n: "Инвентаризационный контроль", x: 0 },
      { n: "Анализ кассовых злоупотреблений", x: 0 },
      { n: "Ведение проекта", x: 0 },
    ],
  },
  {
    front: `Отчёты от СБ получаю — но хорошо это или плохо? Как мы выглядим на фоне рынка?`,
    bg: "#E6F1FB",
    role: "Генеральный директор",
    pains: [
      "Инциденты есть, виновных нет — система не работает",
      "Нет benchmark — не знаю, нормальный ли уровень потерь",
      "Хочу сравнить объекты между собой и с рынком",
    ],
    tags: [
      { n: "Комплексный аудит", x: 0 },
      { n: "Сопровождение внутренних проверок", x: 0 },
      { n: "Служебные проверки", x: 0 },
      { n: "Консультация", x: 0 },
      { n: "Ведение проекта", x: 0 },
    ],
  },
  {
    front: `Оборудование куплено, подрядчики наняты — а единой системы всё равно нет.`,
    bg: "#EEEDFE",
    role: "Руководитель СБ",
    pains: [
      "Подрядчики срывают сроки и не несут ответственности",
      "Каждый объект живёт сам по себе — единой системы нет",
      "Руководство требует результат, а ресурсов не прибавляет",
    ],
    tags: [
      { n: "Консультация по безопасности", x: 0 },
      { n: "СКУД / Контроль доступа", x: 0 },
      { n: "Видеонаблюдение", x: 0 },
      { n: "Разработка регламентов", x: 0 },
      { n: "Физическая охрана", x: 0 },
    ],
  },
  {
    front: `Инвентаризация показывает потери. Но где именно — касса, склад, персонал?`,
    bg: "#E1F5EE",
    role: "Руководитель по Loss Prevention",
    pains: [
      "Внутренние хищения есть — доказательной базы нет",
      "RFID и CCTV внедрены, но не дают ожидаемого эффекта",
      "Нужен независимый взгляд со стороны",
    ],
    tags: [
      { n: "LP аудит", x: 0 },
      { n: "Инвентаризационный контроль", x: 0 },
      { n: "Анализ кассовых злоупотреблений", x: 0 },
      { n: "Сопровождение внутренних проверок", x: 0 },
      { n: "RFID-системы", x: 0 },
    ],
  },
  {
    front: `Чувствую, что внутри что-то нечисто. Поймать за руку не могу — доказательств нет.`,
    bg: "#FAEEDA",
    role: "HR / Внутренний контроль",
    pains: [
      "Схемы сговора сотрудников становятся сложнее",
      "Нет регламентов — всё держится на устных договорённостях",
      "Проверка новых сотрудников формальна и не даёт уверенности",
    ],
    tags: [
      { n: "Сопровождение внутренних проверок", x: 0 },
      { n: "Служебные проверки", x: 0 },
      { n: "Взаимодействие с правоохранителями", x: 0 },
      { n: "Разработка регламентов", x: 0 },
      { n: "LP-тренинги", x: 0 },
    ],
  },
  {
    front: `Контрагент выглядит нормально. Но кто за ним стоит — совершенно непонятно.`,
    bg: "#FBEAF0",
    role: "Закупки / Юридическая служба",
    pains: [
      "Боюсь связаться с аффилированными структурами",
      "Нет инструмента для быстрой проверки нового поставщика",
      "Один ошибочный договор — репутационные и финансовые потери",
    ],
    tags: [
      { n: "Проверка контрагента", x: 0 },
      { n: "Full Due Diligence", x: 0 },
      { n: "Служебные проверки", x: 0 },
      { n: "Консультация", x: 0 },
    ],
  },
];

export default function PainFlip() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // reveal заголовка
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="pains"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#1a1a1a] overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <p
            className={`
              text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4
              transition-all duration-700
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            боли
          </p>

          <h2
            className={`
              text-3xl sm:text-4xl font-bold text-white mb-2
              transition-all duration-700
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "150ms" }}
          >
            Узнайте себя по своей боли
          </h2>

          <p
            className={`
              text-white/60 mb-10 max-w-xl
              transition-all duration-700
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ transitionDelay: "250ms" }}
          >
            Нажмите на карточку — покажем кто вы и что вам подойдёт
          </p>

          {/* Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {DATA.map((card, i) => {
              const reveal = useScrollReveal();

              // направление анимации как в Services
              const direction =
                i % 2 === 0 ? "-translate-x-10" : "translate-x-10";

              return (
                <div
                  key={i}
                  ref={reveal.ref}
                  className={`
                    group relative transition-all duration-700
                    ${
                      reveal.show
                        ? "opacity-100 translate-x-0"
                        : `opacity-0 ${direction}`
                    }
                  `}
                  style={{ transitionDelay: `${200 + i * 120}ms` }}
                >
                  {/* FRONT */}
                  <div
                    onClick={() => setOpen(i)}
                    className={`
                      ${open === i ? "hidden" : "flex"}
                      flex-col justify-between p-6 bg-[#252525] border border-white/10 rounded-2xl cursor-pointer
                      hover:bg-[#2d2d2d] hover:-translate-y-2 hover:border-[#c8f03c]/30
                      transition-all duration-500 min-h-[180px]
                    `}
                  >
                    <p className="text-white/80 leading-relaxed">{card.front}</p>
                    <p className="text-white/40 text-sm text-right">
                      Узнать решение →
                    </p>

                    {/* Hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#c8f03c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
                  </div>

                  {/* BACK */}
                  {open === i && (
                    <div
                      className={`
                        relative p-6 bg-[#252525] border border-white/10 rounded-2xl
                        animate-fadeScale transition-all duration-500
                      `}
                    >
                      <div className="flex justify-end mb-2">
                        <button
                          onClick={() => setOpen(null)}
                          className="text-white/40 hover:text-white text-sm flex items-center gap-1"
                        >
                          <X className="w-4 h-4" /> закрыть
                        </button>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ background: card.bg }}
                        >
                          {ICONS[i]}
                        </div>
                        <p className="text-white font-semibold">{card.role}</p>
                      </div>

                      <p className="text-white/40 text-xs uppercase tracking-wider mb-2">
                        Боли
                      </p>

                      <ul className="space-y-2 mb-4">
                        {card.pains.map((p, idx) => (
                          <li
                            key={idx}
                            className="text-white/70 text-sm flex gap-2"
                          >
                            <span className="text-white/30">—</span>
                            {p}
                          </li>
                        ))}
                      </ul>

                      <p className="text-white/40 text-xs uppercase tracking-wider mb-2">
                        Услуги
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {card.tags.map((t, idx) => (
                          <span
                            key={idx}
                            className={`
                              px-3 py-1 rounded-full text-xs border
                              ${
                                t.x
                                  ? "bg-[#c8f03c] text-[#1a1a1a] border-[#c8f03c]"
                                  : "border-white/20 text-white/70"
                              }
                            `}
                          >
                            {t.n}
                          </span>
                        ))}
                      </div>

                      <a
                        href="#contact"
                        className="w-full flex items-center justify-center gap-2 bg-[#c8f03c] text-[#1a1a1a] py-3 rounded-lg font-semibold text-sm hover:bg-[#d4f55c] transition-all duration-300 hover:scale-105 group"
                      >
                        <span>Обсудить задачу</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </a>

                      {/* Hover gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#c8f03c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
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