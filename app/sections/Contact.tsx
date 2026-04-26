"use client";

import { useEffect, useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Globe,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    message: "",
  });

  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;

    try {
      const response = await fetch("/send.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);

        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: "",
            phone: "",
            email: "",
            company: "",
            message: "",
          });
          setAgreed(false);
        }, 3000);
      }
    } catch (error) {
      console.error("Ошибка:", error);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Телефон",
      content: "+7 901 779-51-62",
      link: "tel:+79017795162",
    },
    {
      icon: Mail,
      title: "Email",
      content: "expert@argusprotect.ru",
      link: "mailto:expert@argusprotect.ru",
    },
    {
      icon: MapPin,
      title: "Адрес",
      content: "г. Москва, ул. Остафьевская, дом 8, к.1",
      link: "#",
    },
    {
      icon: MessageCircle,
      title: "Telegram",
      content: "Telegram канал",
      link: "https://t.me/+R8e9gCZ7m_IzNTgy",
    },
    {
      icon: Globe,
      title: "Сайт-визитка",
      content: "Loss Prevent",
      link: "https://lossprevent.pro",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 lg:py-32 bg-[#1a1a1a] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-[#c8f03c] to-transparent" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="mb-16 lg:mb-20">
            <p
              className={`
                text-[#c8f03c] text-sm font-semibold tracking-widest uppercase mb-4
                transition-all duration-700
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              контакты
            </p>

            <h2
              className={`
                text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight
                transition-all duration-700 delay-100
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Получить первичную информацию
            </h2>

            <p
              className={`
                text-white/60 text-lg mt-4 max-w-2xl
                transition-all duration-700 delay-200
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
            >
              Оставьте заявку — мы свяжемся с вами в ближайшее время для обсуждения задачи
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

            {/* FORM */}
            <div
              className={`
                lg:col-span-3 min-w-0
                transition-all duration-700 delay-300
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}
              `}
            >
              <div className="bg-[#252525] rounded-3xl p-4 sm:p-6 lg:p-10 border border-white/5">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-20 h-20 bg-[#c8f03c] rounded-full flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-[#1a1a1a]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Спасибо!</h3>
                    <p className="text-white/60">Мы свяжемся с вами в ближайшее время.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Name + Phone */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="min-w-0">
                        <label className="block text-white/60 text-sm mb-2">Ваше имя *</label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-white/30 focus:border-[#c8f03c] h-12"
                          placeholder="Иван Иванов"
                        />
                      </div>

                      <div className="min-w-0">
                        <label className="block text-white/60 text-sm mb-2">Телефон *</label>
                        <Input
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-white/30 focus:border-[#c8f03c] h-12"
                          placeholder="+7 (___) ___-__-__"
                        />
                      </div>
                    </div>

                    {/* Email + Company */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="min-w-0">
                        <label className="block text-white/60 text-sm mb-2">Email</label>
                        <Input
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-white/30 focus:border-[#c8f03c] h-12"
                          placeholder="email@company.com"
                        />
                      </div>

                      <div className="min-w-0">
                        <label className="block text-white/60 text-sm mb-2">Компания</label>
                        <Input
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-white/30 focus:border-[#c8f03c] h-12"
                          placeholder="Название компании"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="min-w-0">
                      <label className="block text-white/60 text-sm mb-2">Сообщение</label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-white/30 focus:border-[#c8f03c] min-h-[120px] resize-none"
                        placeholder="Опишите ваши задачи или вопросы..."
                      />
                    </div>

                    {/* Agreement */}
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="agreement"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-5 h-5 mt-0.5 rounded border-white/20 bg-[#1a1a1a] text-[#c8f03c] focus:ring-[#c8f03c] focus:ring-offset-0"
                      />
                      <label htmlFor="agreement" className="text-white/60 text-sm">
                        Я подтверждаю своё согласие с{" "}
                        <a href="#" className="text-[#c8f03c] hover:underline">
                          Политикой конфиденциальности
                        </a>{" "}
                        и даю согласие на обработку персональных данных
                      </label>
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={!agreed}
                      className="w-full bg-[#c8f03c] text-[#1a1a1a] hover:bg-[#d4f55c] h-14 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Обсудить задачу
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* CONTACT INFO */}
            <div
              className={`
                lg:col-span-2 min-w-0
                transition-all duration-700 delay-400
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}
              `}
            >
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.link.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`
                      flex min-w-0 items-start gap-4 p-5 bg-[#252525] rounded-2xl border border-white/5
                      hover:border-[#c8f03c]/30 transition-all group
                      opacity-0 translate-x-4
                      ${isVisible ? `opacity-100 translate-x-0 transition-all duration-700 delay-[${400 + index * 120}ms]` : ""}
                    `}
                  >
                    <div className="w-12 h-12 bg-[#c8f03c]/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#c8f03c]/20 transition-colors">
                      <item.icon className="w-6 h-6 text-[#c8f03c]" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-white/60 text-sm mb-1 break-words">
                        {item.title}
                      </p>
                      <p className="text-white font-medium group-hover:text-[#c8f03c] transition-colors break-words">
                        {item.content}
                      </p>
                    </div>

                    <ArrowRight className="w-5 h-5 text-white/20 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
                  </a>
                ))}
              </div>

              {/* Organization */}
              <div
                className={`
                  mt-8 p-6 bg-[#252525] rounded-2xl border border-white/5 min-w-0
                  transition-all duration-700 delay-[900ms]
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                `}
              >
                <p className="text-white/60 text-sm mb-2 break-words">Организация</p>
                <p className="text-white font-medium break-words">ИП Елисеев В.В.</p>
                <p className="text-white/50 text-sm mt-2 break-words">
                  Юридический адрес: г. Москва, ул. Остафьевская, дом 8, к.1
                </p>
              </div>

              {/* Quick CTA */}
              <div
                className={`
                  mt-8 p-6 bg-gradient-to-br from-[#c8f03c]/20 to-[#c8f03c]/5 rounded-2xl border border-[#c8f03c]/20 min-w-0
                  transition-all duration-700 delay-[1050ms]
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                `}
              >
                <p className="text-white font-semibold mb-2 break-words">
                  Срочный вопрос?
                </p>
                <p className="text-white/60 text-sm mb-4 break-words">
                  Позвоните напрямую для оперативной консультации
                </p>
                <a
                  href="tel:+79017795162"
                  className="inline-flex items-center gap-2 text-[#c8f03c] font-semibold hover:underline break-words"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  +7 901 779-51-62
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
