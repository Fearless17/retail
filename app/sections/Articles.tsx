"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Хук появления
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setShow(entry.isIntersecting),
      { threshold: 0.2 },
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, show };
}

export default function Articles() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();

  const articles = [
    {
      title: "Аудит безопасности и предотвращение потерь своими силами",
      description:
        "Большинство собственников узнают об уязвимостях только после кражи или недостачи. Деньги уже потеряны. Аудит вовремя стоит в десятки раз меньше, чем последствия, которые он предотвращает",
      image: "/images/articles/loss-prevention.jpg",
      slug: "/audit.html",
    },
    {
      title:
        "Зачем компаниям нужны регламенты, политики и инструкции в сфере безопасности и предотвращения потерь",
      description:
        "30–50% всех потерь в розничной торговле — это не покупатели-воры и не поставщики. Это сотрудники. Разбираем механизмы, сигналы тревоги и инструменты профилактики",
      image: "/images/articles/cctv.jpg",
      slug: "/reglaments.html",
    },
    {
      title: "Предотвращение потерь при кассовых операциях в Fashion Retail",
      description:
        "Касса — финальная точка контакта с покупателем и одновременно наиболее уязвимое звено в цепочке товародвижения. Разбираем системные механизмы потерь и методы их предотвращения",
      image: "/images/articles/rfid.jpg",
      slug: "/kassa.html",
    },
    {
      title:
        "Внутренние потери в ритейле: почему крадут свои — и как это остановить",
      description:
        "30–50% всех потерь в розничной торговле — это не покупатели-воры и не поставщики. Это сотрудники. Разбираем механизмы, сигналы тревоги и инструменты профилактики",
      image: "/images/articles/rfid.jpg",
      slug: "/losses.html",
    },
    {
      title:
        "Как выбрать консультанта по безопасности: 7 вопросов, которые нужно задать",
      description:
        "Рынок консультантов по LP полон специалистов с красивыми презентациями. Одни сокращают потери в разы. Другие создают видимость работы. Правильные вопросы помогут отличить одних от других ещё до подписания договора",
      image: "/images/articles/rfid.jpg",
      slug: "/consultant.html",
    },
  ];

  return (
    <section
      id="articles"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 bg-[#c8f03c]/5 blur-3xl rounded-full" />
      </div>

      {/* Vertical decorative text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none">
        <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
          СТАТЬИ
        </p>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <p
            ref={headerP.ref}
            className={`
              text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4
              transition-all duration-700
              ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            полезные материалы
          </p>

          <h2
            ref={headerH.ref}
            className={`
              text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight
              transition-all duration-700 delay-100
              ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            Статьи и разборы
            <span className="text-white/60"> по безопасности и предотвращению потерь</span>
          </h2>
        </div>

        {/* Articles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => {
            const card = useScrollReveal();

            return (
              <div
                key={index}
                ref={card.ref}
                className={`
                  bg-[#252525] rounded-3xl border border-white/5 overflow-hidden group
                  transition-all duration-700
                  ${card.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                `}
                style={{ transitionDelay: `${150 + index * 150}ms` }}
              >
                {/* <div className="h-48 w-full overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                </div> */}

                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-white text-xl font-semibold mb-3 group-hover:text-[#c8f03c] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-white/60 text-sm mb-6 flex-grow">
                    {article.description}
                  </p>

                  <div className="mt-auto">
                    <Link
                      href={article.slug}
                      className="inline-block px-5 py-2 rounded-xl bg-[#c8f03c] text-black font-semibold hover:bg-[#d4ff4a] transition-all w-auto"
                    >
                      Читать далее →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
