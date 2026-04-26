"use client";

import { useState } from "react";


export default function CounterpartyCheck() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white leading-relaxed px-4 py-10">
      <div className="max-w-4xl mx-auto bg-[#252525] rounded-2xl shadow-xl p-10 border border-white/10">

        {/* HEADER */}
        <header className="text-center mb-10 border-b border-white/10 pb-6">
          <h1 className="text-white mb-4 text-4xl font-bold">
            Как составить «портрет» компании за 5 минут
          </h1>
          <p className="text-white/60 text-lg mb-3">
            Пошаговый гайд для быстрой проверки контрагента
          </p>
          <div className="inline-block bg-[#c8f03c] text-[#1a1a1a] px-4 py-1.5 rounded-full font-bold text-sm">
            Всего 5 минут
          </div>
        </header>

        {/* REQUIREMENTS */}
        <section className="bg-[#2a2a2a] border-l-4 border-[#c8f03c] p-5 my-6 rounded-r-lg">
          <h2 className="text-white mb-2 text-xl font-semibold">
            📋 Что вам понадобится
          </h2>
          <p className="text-white/70">
            Только ИНН компании (или ОГРН). Если у вас есть только название —
            найдите ИНН через поисковик. Названий много, ИНН уникален.
          </p>
        </section>

        {/* STEPS */}
        {[
          {
            title: "Шаг 1. Проверка статуса и реквизитов",
            time: "1 минута",
            source: "egrul.nalog.ru (ФНС России)",
            content: (
              <>
                <p className="text-white/80">Введите ИНН и скачайте выписку (PDF).</p>

                <div className="bg-[#3a3a1f] border-l-4 border-[#c8f03c] p-4 my-4 rounded-r-md">
                  <p>
                    <strong>Статус:</strong> Компания должна быть «Действующая».
                    Если «Ликвидация» — стоп.
                  </p>
                </div>

                <div className="bg-[#3a1f1f] border-l-4 border-[#f44336] p-4 my-4 rounded-r-md">
                  <p>
                    <strong>Недостоверность сведений:</strong> Фраза «Сведения недостоверны» — красный флаг.
                  </p>
                </div>

                <p className="text-white/80">
                  <strong>Дата регистрации:</strong> Если фирме 2 недели, а предлагает контракт на миллионы — риск.
                </p>
              </>
            ),
          },
          {
            title: "Шаг 2. Судебные дела",
            time: "1.5 минуты",
            source: "kad.arbitr.ru",
            content: (
              <>
                <p className="text-white/80">Проверьте судебные дела по ИНН.</p>

                <div className="bg-[#3a3a1f] border-l-4 border-[#c8f03c] p-4 my-4 rounded-r-md">
                  <p>
                    <strong>Ответчик:</strong> Много исков о неисполнении обязательств — компания не платит.
                  </p>
                </div>

                <div className="bg-[#3a1f1f] border-l-4 border-[#f44336] p-4 my-4 rounded-r-md">
                  <p>
                    <strong>Банкротство:</strong> Если есть дело о банкротстве — сотрудничать нельзя.
                  </p>
                </div>
              </>
            ),
          },
          {
            title: "Шаг 3. Долги и приставы",
            time: "1 минута",
            source: "fssp.gov.ru",
            content: (
              <>
                <p className="text-white/80">Проверьте исполнительные производства.</p>

                <div className="bg-[#3a1f1f] border-l-4 border-[#f44336] p-4 my-4 rounded-r-md">
                  <p>
                    <strong>Критично:</strong> Ст. 46 ч.1 п.3–4 — приставы не смогли взыскать долг. У компании ничего нет.
                  </p>
                </div>
              </>
            ),
          },
          {
            title: "Шаг 4. Налоговые долги и блокировки",
            time: "30 секунд",
            source: "pb.nalog.ru",
            content: (
              <>
                <p className="text-white/80">Проверьте задолженности и блокировки счетов.</p>

                <div className="bg-[#3a3a1f] border-l-4 border-[#c8f03c] p-4 my-4 rounded-r-md">
                  <p>Сервис «Банкинформ» покажет действующие блокировки счетов.</p>
                </div>
              </>
            ),
          },
          {
            title: "Шаг 5. Репутация и массовость",
            time: "1 минута",
            source: "Google / Яндекс + «За честный бизнес»",
            content: (
              <>
                <div className="bg-[#3a3a1f] border-l-4 border-[#c8f03c] p-4 my-4 rounded-r-md">
                  <p>
                    <strong>Массовость:</strong> 50 компаний по одному адресу — признак «помойки».
                  </p>
                </div>

                <p className="text-white/80">
                  Проверьте отзывы: «Название компании отзывы сотрудников», «Название мошенники».
                </p>
              </>
            ),
          },
        ].map((step, i) => (
          <div
            key={i}
            className="bg-[#2a2a2a] rounded-lg p-6 mb-6 shadow-lg border border-white/10 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 h-full w-[6px] bg-[#c8f03c]" />

            <div className="flex justify-between items-center mb-4 flex-wrap">
              <h2 className="text-white text-xl font-semibold">{step.title}</h2>
              <div className="bg-[#3a3a3a] text-white px-3 py-1 rounded-full font-bold text-sm mt-2">
                {step.time}
              </div>
            </div>

            <p className="text-[#c8f03c] font-medium mb-4">
              <strong>Где:</strong> {step.source}
            </p>

            {step.content}
          </div>
        ))}

        {/* CHECKLIST */}
        <section className="bg-[#2a2a2a] rounded-lg p-6 my-8 border border-dashed border-white/20">
          <h2 className="text-white mb-4 text-center text-xl font-semibold">
            🚩 Красные флаги (Чек‑лист)
          </h2>

          {[
            "Есть запись о недостоверности сведений в ЕГРЮЛ.",
            "Есть исполнительные производства по ст. 46.",
            "Действующие блокировки счетов.",
            "Арбитражные иски о неисполнении обязательств.",
            "Массовый директор или адрес.",
          ].map((label, i) => (
            <div
              key={i}
              className={`flex items-start mb-4 pb-4 border-b border-white/10 last:border-none last:pb-0 ${
                checked[i] ? "bg-[#3a1f1f]" : ""
              }`}
            >
              <input
                type="checkbox"
                className="mr-4 mt-1 scale-125"
                checked={checked[i] || false}
                onChange={() => toggle(String(i))}
              />
              <label
                className={`cursor-pointer font-medium ${
                  checked[i] ? "text-[#f44336] font-bold" : "text-white"
                }`}
                onClick={() => toggle(String(i))}
              >
                {label}
              </label>
            </div>
          ))}
        </section>

        {/* SUMMARY */}
        <section className="bg-[#1f2a1f] rounded-lg p-6 mt-8 border-l-4 border-[#4caf50]">
          <h2 className="text-white mb-4 text-xl font-semibold">Резюме</h2>
          <ul className="list-disc pl-6 text-white/80">
            <li>Жива ли компания.</li>
            <li>Платит ли она налоги.</li>
            <li>Есть ли у неё деньги.</li>
            <li>Обманывает ли она партнеров.</li>
          </ul>
        </section>

        {/* FOOTER */}
        <footer className="text-center mt-10 text-white/60 text-sm pt-5 border-t border-white/10">
          <p>Используйте этот гайд для проверки контрагентов</p>
          <p>© 2026 Гайд по проверке компаний</p>
        </footer>
      </div>
    </div>
  );
}
