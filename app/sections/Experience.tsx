// "use client";

// import { useEffect, useRef, useState } from "react";
// import { Building2, TrendingDown, Award } from "lucide-react";

// // Хук для появления при скролле
// function useScrollReveal() {
//   const ref = useRef<HTMLDivElement>(null);
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setShow(true);
//         else setShow(false);
//       },
//       { threshold: 0.2 }
//     );

//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, []);

//   return { ref, show };
// }

// export default function Experience() {
//   const headerP = useScrollReveal();
//   const headerH = useScrollReveal();

//   const companies = [
//     {
//       name: "Kuhmaster",
//       period: "Февраль 2023 — Май 2025",
//       position: "Руководитель отдела Внутренний аудит",
//       logo: "/images/logos/kuhmaster.png",
//       achievements: [
//         "Проведение аудита в области безопасности и предотвращения потерь",
//         "Консультация в облаcти предотвращения потерь и безопасности Агрохолдинга",
//         "Создание регламентов, политик, положений в области безопасности",
//         "Интеграция систем безопасности в операционные программы агрохолдинга",
//       ],
//     },
//     {
//       name: "JamilCo",
//       period: "Февраль 2023 — Май 2025",
//       position: "Руководитель отдела Внутренний аудит",
//       achievements: [
//         "Интеграция удалённого видеонаблюдения",
//         "Внедрение СКУД на складе",
//         "Организация режимов смен и перерывов",
//         "Разработка ключевых регламентов",
//         "Сокращение логистических циклов на 60%",
//         "3-кратное увеличение объёма отсмотренного материала на оператора",
//       ],
//       brands: [
//         "New Balance",
//         "Timberland",
//         "MotherBear",
//         "Elena Miro",
//         "Kiko",
//         "St. James",
//         "Salvatore Ferragamo",
//       ],
//       logos: [
//         "/images/logos/new-balance.png",
//         "/images/logos/timberland.png",
//         "/images/logos/motherbear.png",
//         "/images/logos/elenamiro.png",
//         "/images/logos/kiko.png",
//         "/images/logos/stjames.png",
//         "/images/logos/ferragamo.png",
//       ],
//     },
//     {
//       name: "RMIXED (feat Inditex)",
//       period: "Февраль 2023 — Май 2025",
//       position: "Менеджер СБ",
//       achievements: [
//         "Реализация проекта ребрендинга за 1 месяц",
//         "Снижение OPEX подразделений на 15%+",
//         "Ребрендинг 250 магазинов за 1 месяц",
//       ],
//       brands: ["Maag", "ECRU", "Vilet", "DUB"],
//       logos: [
//         "/images/logos/maag.png",
//         "/images/logos/ecru.png",
//         "/images/logos/vilet.png",
//         "/images/logos/dub.png",
//       ],
//     },
//     {
//       name: "UNIQLO",
//       period: "2018 — 2023",
//       position: "Руководитель отдела предотвращения потерь и безопасности",
//       logo: "/images/logos/uniqlo.jpg",
//       achievements: [
//         "Снижение потерь с 3% до 0.35%",
//         "Экономия более 200 млн руб.",
//         "Глобальный RFID-проект (3000 магазинов)",
//         "Лучший сотрудник UNIQLO (2 раза)",
//         "Ускорение инвентаризации на 65% через RFID-интеграцию",
//       ],
//     },
//     {
//       name: "OBI",
//       period: "2015 — 2018",
//       position: "Менеджер отдела внутреннего контроля",
//       logo: "/images/logos/obi.jpg",
//       achievements: [
//         "DIY-ритейл, товары для дома и ремонта",
//         "Оптимизация систем безопасности",
//         "Внедрение антикражных систем",
//       ],
//     },
//   ];

//   return (
//     <section
//       id="experience"
//       className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
//     >
//       {/* Background decoration */}
//       <div className="absolute inset-0">
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c8f03c]/5 rounded-full blur-3xl" />
//       </div>

//       {/* Vertical decorative text */}
//       <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:block">
//         <p className="vertical-text text-white/5 text-5xl font-black tracking-wider">
//           ОПЫТ РАБОТЫ
//         </p>
//       </div>

//       <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
//         <div className="max-w-7xl mx-auto">

//           {/* Section Header */}
//           <div className="mb-16 lg:mb-20">
//             <p
//               ref={headerP.ref}
//               className={`
//                 text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4 transition-all duration-700
//                 ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
//               `}
//             >
//               опыт работы в ритейле
//             </p>

//             <h2
//               ref={headerH.ref}
//               className={`
//                 text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight transition-all duration-700 delay-100
//                 ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
//               `}
//             >
//               Выполненные и действующие проекты
//               <span className="text-white/60"> в ведущих компаниях</span>
//             </h2>
//           </div>

//           {/* Companies List */}
//           <div className="space-y-6">
//             {companies.map((company, index) => {
//               const card = useScrollReveal();

//               // направление вылета
//               const direction =
//                 index % 2 === 0
//                   ? "-translate-x-20" // слева
//                   : "translate-x-20";  // справа

//               return (
//                 <div
//                   key={index}
//                   ref={card.ref}
//                   className={`
//                     group relative bg-[#252525] rounded-3xl p-8 lg:p-10 border border-white/5
//                     hover:border-[#c8f03c]/30 transition-all duration-500

//                     transition-all duration-700
//                     ${card.show ? "opacity-100 translate-x-0" : `opacity-0 ${direction}`}
//                   `}
//                   style={{ transitionDelay: `${150 + index * 150}ms` }}
//                 >
//                   <div className="grid lg:grid-cols-3 gap-6 lg:gap-10">
//                     {/* Company Info */}
//                     <div className="lg:col-span-1">
//                       <div className="flex items-center gap-3 mb-4">
//                         <div
//                           className={
//                             company.logo
//                               ? "w-14 h-14 rounded-xl overflow-hidden"
//                               : "w-10 h-10 bg-[#c8f03c]/10 rounded-xl flex items-center justify-center overflow-hidden"
//                           }
//                         >
//                           {company.logo ? (
//                             <img
//                               src={company.logo}
//                               alt={company.name}
//                               className="w-full h-full object-contain"
//                             />
//                           ) : (
//                             <Building2 className="w-6 h-6 text-[#c8f03c]" />
//                           )}
//                         </div>

//                         <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-[#c8f03c] transition-colors">
//                           {company.name}
//                         </h3>
//                       </div>

//                       {company.brands && (
//                         <div className="mt-4">
//                           <p className="text-white/50 text-sm mb-2">Бренды:</p>

//                           <div className="grid grid-cols-2 gap-3">
//                             {company.brands.map((brand, i) => (
//                               <div key={i} className="flex items-center gap-1">
//                                 {company.logos?.[i] && (
//                                   <img
//                                     src={company.logos[i]}
//                                     alt={brand}
//                                     className="w-10 h-10 object-contain opacity-80"
//                                   />
//                                 )}
//                                 <span className="text-white/70 text-sm">
//                                   {brand}
//                                 </span>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>

//                     {/* Achievements */}
//                     <div className="lg:col-span-2">
//                       <div className="flex items-center gap-2 mb-4">
//                         <Award className="w-5 h-5 text-[#c8f03c]" />
//                         <p className="text-white font-semibold">
//                           Ключевые достижения
//                         </p>
//                       </div>

//                       <div className="grid sm:grid-cols-2 gap-3">
//                         {company.achievements.map((achievement, i) => (
//                           <div key={i} className="flex items-start gap-3">
//                             <TrendingDown className="w-5 h-5 text-[#c8f03c] mt-0.5 flex-shrink-0" />
//                             <p className="text-white/70 text-sm">{achievement}</p>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Hover gradient */}
//                   <div className="absolute inset-0 bg-gradient-to-r from-[#c8f03c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-3xl" />
//                 </div>
//               );
//             })}
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import { useEffect, useRef, useState } from "react";

// Хук появления
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setShow(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, show };
}

export default function ExperienceMarquee() {
  const headerP = useScrollReveal();
  const headerH = useScrollReveal();
  const marquee = useScrollReveal();

  const companies = [
    {
      name: "Kuhmaster",
      logo: "/images/logos/kuhmaster.png",
      brands: [],
      logos: [],
    },
    {
      name: "JamilCo",
      logo: "/images/logos/jamilco.jpg",
      brands: [
        "New Balance",
        "Timberland",
        "MotherBear",
        "Elena Miro",
        "Kiko",
        "St. James",
        "Salvatore Ferragamo",
      ],
      logos: [
        "/images/logos/new-balance.png",
        "/images/logos/timberland.png",
        "/images/logos/motherbear.png",
        "/images/logos/elenamiro.png",
        "/images/logos/kiko.png",
        "/images/logos/stjames.png",
        "/images/logos/ferragamo.png",
      ],
    },
    {
      name: "RMIXED (feat Inditex)",
      logo: "/images/logos/inditex.png",
      brands: ["Maag", "ECRU", "Vilet", "DUB"],
      logos: [
        "/images/logos/maag.png",
        "/images/logos/ecru.png",
        "/images/logos/vilet.png",
        "/images/logos/dub.png",
      ],
    },
    {
      name: "UNIQLO",
      logo: "/images/logos/uniqlo.jpg",
      brands: [],
      logos: [],
    },
    {
      name: "OBI",
      logo: "/images/logos/obi.jpg",
      brands: [],
      logos: [],
    },
  ];

  const marqueeItems = companies.flatMap((company) => {
    const arr = [
      { type: "company", name: company.name, logo: company.logo },
    ];

    company.brands?.forEach((brand, i) => {
      arr.push({
        type: "brand",
        name: brand,
        logo: company.logos?.[i] || "",
      });
    });

    return arr;
  });

  return (
    <section id="experience" className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden">

      {/* Header */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 max-w-7xl mx-auto">
        <p
          ref={headerP.ref}
          className={`text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4 transition-all duration-700
            ${headerP.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          опыт работы
        </p>

        <h2
          ref={headerH.ref}
          className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight transition-all duration-700 delay-100
            ${headerH.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          Компании и бренды, с которыми я работал
        </h2>
      </div>

      {/* Marquee */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
      <div
        ref={marquee.ref}
        className={`relative overflow-hidden mt-12 transition-all duration-700
          ${marquee.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        {/* Ограничение контейнером — как в Partners */}
        

          <div className="marquee-track flex gap-6">
            {marqueeItems.map((item, index) => (
              <div
                key={index}
                className="min-w-[200px] bg-[#252525] rounded-2xl border border-white/5 p-6 flex-shrink-0 
                           hover:border-[#c8f03c]/30 transition-all text-center"
              >
                <div className="h-14 mb-4 flex items-center justify-center bg-white/5 rounded-xl p-2">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-white/40 text-xs">no logo</span>
                  )}
                </div>

                <h3 className="text-white font-semibold text-sm text-center">
                  {item.name}
                </h3>

                {item.type === "brand" && (
                  <p className="text-[#c8f03c] text-xs mt-1">бренд</p>
                )}
              </div>
            ))}

            {/* Вторая копия */}
            {marqueeItems.map((item, index) => (
              <div
                key={`copy-${index}`}
                className="min-w-[200px] bg-[#252525] rounded-2xl border border-white/5 p-6 flex-shrink-0 
                           hover:border-[#c8f03c]/30 transition-all text-center"
              >
                <div className="h-14 mb-4 flex items-center justify-center bg-white/5 rounded-xl p-2">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-white/40 text-xs">no logo</span>
                  )}
                </div>

                <h3 className="text-white font-semibold text-sm text-center">
                  {item.name}
                </h3>

                {item.type === "brand" && (
                  <p className="text-[#c8f03c] text-xs mt-1">бренд</p>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
