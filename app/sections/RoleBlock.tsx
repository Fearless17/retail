"use client";

import { useState } from "react";
import {
  Briefcase,
  Building2,
  Shield,
  Search,
  ClipboardList,
  Scale,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

import { PERS } from "../data/pers-data";

// Маппинг иконок lucide-react к ролям
const ICONS = [
  <Briefcase className="w-5 h-5 text-[#1a1a1a]" />,
  <Building2 className="w-5 h-5 text-[#1a1a1a]" />,
  <Shield className="w-5 h-5 text-[#1a1a1a]" />,
  <Search className="w-5 h-5 text-[#1a1a1a]" />,
  <ClipboardList className="w-5 h-5 text-[#1a1a1a]" />,
  <Scale className="w-5 h-5 text-[#1a1a1a]" />,
];

export default function RoleBlock() {
  const [active, setActive] = useState(0);

  // всё свернуто по умолчанию
  const [openAcc, setOpenAcc] = useState([false, false, false]);

  const toggleAcc = (i: number) => {
    setOpenAcc((prev) => {
      const updated = [...prev];
      updated[i] = !updated[i];
      return updated;
    });
  };

  const R = PERS[active];

  return (
    <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 shadow-xl mb-10">

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PERS.map((p, i) => (
          <button
            key={i}
            onClick={() => {
              setActive(i);
              setOpenAcc([false, false, false]);
            }}
            className={`
              px-4 py-2 rounded-full text-sm flex items-center gap-2 border transition-all
              ${active === i
                ? "bg-[#c8f03c] text-[#1a1a1a] border-[#c8f03c]"
                : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"}
            `}
          >
            {ICONS[i]}
            {p.role}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="border border-white/10 rounded-2xl overflow-hidden bg-[#252525]">

        {/* Header */}
        <div className="flex items-center gap-4 p-5 border-b border-white/10">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: R.bg }}
          >
            {ICONS[active]}
          </div>
          <div>
            <p className="text-white font-semibold">{R.role}</p>
            <p className="text-white/50 text-sm">{R.hint}</p>
          </div>
        </div>

        {/* Pain (одна строка) */}
        <div className="p-5 border-b border-white/10">
          <p className="text-white/70 text-sm italic">{R.pain}</p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-white/10">

          {/* Боли и задачи */}
          <div>
            <button
              onClick={() => toggleAcc(0)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition"
            >
              <span className="text-white text-sm font-medium">Боли и задачи</span>
              <ChevronDown
                className={`w-4 h-4 text-white/40 transition-transform duration-300 ${
                  openAcc[0] ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`
                overflow-hidden transition-[max-height] duration-500 ease-in-out
                ${openAcc[0] ? "max-h-[800px]" : "max-h-0"}
              `}
            >
              <div className="p-4 pt-0">
                <ul className="space-y-2">
                  {R.pains.map((t, idx) => (
                    <li key={idx} className="text-white/60 text-sm flex gap-2">
                      <span className="text-white/30">—</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Что вы получите */}
          <div>
            <button
              onClick={() => toggleAcc(1)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition"
            >
              <span className="text-white text-sm font-medium">Что вы получите</span>
              <ChevronDown
                className={`w-4 h-4 text-white/40 transition-transform duration-300 ${
                  openAcc[1] ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`
                overflow-hidden transition-[max-height] duration-500 ease-in-out
                ${openAcc[1] ? "max-h-[800px]" : "max-h-0"}
              `}
            >
              <div className="p-4 pt-0">
                <ul className="space-y-2">
                  {R.gets.map((t, idx) => (
                    <li key={idx} className="text-white/60 text-sm flex gap-2">
                      <span className="text-white/30">—</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Подходящие услуги */}
          <div>
            <button
              onClick={() => toggleAcc(2)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition"
            >
              <span className="text-white text-sm font-medium">Подходящие услуги</span>
              <ChevronDown
                className={`w-4 h-4 text-white/40 transition-transform duration-300 ${
                  openAcc[2] ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`
                overflow-hidden transition-[max-height] duration-500 ease-in-out
                ${openAcc[2] ? "max-h-[800px]" : "max-h-0"}
              `}
            >
              <div className="p-4 pt-0">

                {/* Теги */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {R.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className={`
                        px-3 py-1 rounded-full text-xs border transition-all
                        ${t.x
                          ? "bg-[#c8f03c] text-[#1a1a1a] border-[#c8f03c]"
                          : "border-white/20 text-white/70"}
                      `}
                    >
                      {t.n}
                    </span>
                  ))}
                </div>

                {/* CTA — ведёт туда же, что и кнопка в Hero */}
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 bg-[#c8f03c] text-[#1a1a1a] py-3 rounded-lg font-semibold text-sm hover:bg-[#d4f55c] transition-all duration-300 hover:scale-105 group"
                >
                  <span>Обсудить задачу</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

              </div>
            </div>
          </div>

        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between p-4 bg-[#1a1a1a]/40 border-t border-white/10">
          <button
            disabled={active === 0}
            onClick={() => setActive((p) => Math.max(0, p - 1))}
            className="text-white/60 text-sm border border-white/20 px-3 py-1 rounded-lg disabled:opacity-30 hover:bg-white/10 transition"
          >
            ← Назад
          </button>

          <span className="text-white/40 text-sm">{active + 1} / {PERS.length}</span>

          <button
            disabled={active === PERS.length - 1}
            onClick={() => setActive((p) => Math.min(PERS.length - 1, p + 1))}
            className="text-white/60 text-sm border border-white/20 px-3 py-1 rounded-lg disabled:opacity-30 hover:bg-white/10 transition"
          >
            Вперёд →
          </button>
        </div>
      </div>
    </div>
  );
}
