"use client";

import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const smoothScroll = (selector: string) => {
    const target = document.querySelector(selector) as HTMLElement | null;
    if (!target) return;

    const headerOffset = 90;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 600;
    let startTime: number | null = null;

    const easeInOutQuad = (t: number) =>
      t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const eased = easeInOutQuad(progress);

      window.scrollTo(0, startPosition + distance * eased);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const footerLinks = {
    services: [
      { name: "Консультация по безопасности", href: "#services" },
      { name: "Проверка контрагентов", href: "#services" },
      { name: "Ведение проектов", href: "#services" },
      // { name: "Физическая охрана", href: "#services" },
      // { name: "Видеонаблюдение", href: "#services" },
      // { name: "СКУД", href: "#services" },
    ],
    nav: [
      { name: "Обо мне", href: "#about" },
      // { name: "Вид услуг", href: "#services" },
      { name: "Опыт работы", href: "#experience" },
      // { name: "Партнеры", href: "#partners" },
      { name: "Процесс работы", href: "#process" },
      { name: "Статьи", href: "#articles" },
      { name: "Отзывы", href: "#reviews" },
      // { name: "Боли", href: "#pains" },
      // { name: "Стоимость", href: "#pricing" },
      { name: "Контакты", href: "#contact" },
    ],
    legal: [
      { name: "Политика конфиденциальности", href: "/privacy-policy.html" },
      { name: "Согласие на обработку данных", href: "/data-consent.html" },
    ],
  };

  return (
    <footer className="relative bg-[#0f0f0f] pt-16 lg:pt-24 pb-8">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8f03c]/30 to-transparent" />

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pb-12 lg:pb-16 border-b border-white/5">
            {/* Logo & Description */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <a href="/" className="flex items-center gap-3 mb-6">
                <img
                  src="/images/logo_elis.png"
                  alt="Елисеев Консалт"
                  className="h-12 w-auto"
                />
              </a>

              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Консультация от Эксперта в области безопасности и предотвращения
                потерь.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a
                  href="tel:+79017795162"
                  className="flex items-center gap-2 text-white hover:text-[#c8f03c] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+7 901 779-51-62</span>
                </a>

                <a
                  href="mailto:expert@argusprotect.ru"
                  className="flex items-center gap-2 text-white/50 hover:text-[#c8f03c] transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>expert@argusprotect.ru</span>
                </a>

                <div className="flex items-center gap-2 text-white/50 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>г. Москва, ул. Остафьевская, 8</span>
                </div>
              </div>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Услуги</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => smoothScroll(link.href)}
                      className="text-white/50 hover:text-[#c8f03c] transition-colors text-sm text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Навигация</h4>
              <ul className="space-y-3">
                {footerLinks.nav.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => smoothScroll(link.href)}
                      className="text-white/50 hover:text-[#c8f03c] transition-colors text-sm text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">
                Правовая информация
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-[#c8f03c] transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © 2026 ИП Елисеев В.В. Все права защищены.
            </p>

            {/* Back to top button */}
            <button
              onClick={() => smoothScroll("body")}
              className="flex items-center gap-2 text-white/50 hover:text-[#c8f03c] transition-colors group"
            >
              <span className="text-sm">вернуться наверх</span>
              <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#c8f03c]/20 transition-colors">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
