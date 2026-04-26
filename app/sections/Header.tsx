"use client";

import { Menu, Phone, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Кастомный smooth scroll без зависимости от браузера
  const smoothScroll = (selector: string) => {
    const target = document.querySelector(selector) as HTMLElement | null;
    if (!target) return;

    const headerOffset = 90;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 600; // ms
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Обо мне", href: "#about" },
    { name: "Вид Услуг", href: "#services" },
    { name: "Опыт работы", href: "#experience" },
    // { name: "Партнеры", href: "#partners" },
    { name: "Процесс", href: "#process" },
    // { name: "Стоимость", href: "#pricing" },
    { name: "Статьи", href: "#articles" },
    { name: "Отзывы", href: "#reviews" },
    { name: "Боли", href: "#pains" },
    { name: "Контакты", href: "#contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={
        isScrolled
          ? {
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              background: "rgba(26, 26, 26, 0.8)",
            }
          : {}
      }
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="/"
            // onClick={(e) => {
            //   e.preventDefault();
            //   smoothScroll("#top");
            // }}
            className="flex items-center gap-3"
          >
            <img
              src="/images/logo_elis.png"
              alt="Елисеев Консалт"
              className="h-10 lg:h-12 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="max-[1495px]:hidden flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => smoothScroll(link.href)}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4 lg:gap-6">
            <a
              href="tel:+79017795162"
              className="hidden md:flex items-center gap-2 text-white"
            >
              <Phone className="w-4 h-4 text-[#c8f03c]" />
              <span className="text-sm font-semibold">+7 901 779-51-62</span>
            </a>

            <button
              onClick={() => smoothScroll("#contact")}
              className="hidden sm:flex items-center gap-2 bg-[#c8f03c] text-[#1a1a1a] px-4 py-2 lg:px-6 lg:py-3 rounded-full font-medium text-sm hover:bg-[#d4f55c] transition-colors"
            >
              Обсудить задачу
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="min-[1495px]:hidden text-white p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="min-[1495px]:hidden bg-[#1a1a1a] border-t border-white/10">
          <nav className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setTimeout(() => smoothScroll(link.href), 200);
                }}
                className="block text-left w-full text-white/80 hover:text-white py-2 text-lg"
              >
                {link.name}
              </button>
            ))}

            <a
              href="tel:+79017795162"
              className="flex items-center gap-2 text-[#c8f03c] py-2"
            >
              <Phone className="w-5 h-5" />
              <span>+7 901 779-51-62</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}