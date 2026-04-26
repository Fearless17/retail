
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Experience from "./sections/Experience";
import Partners from "./sections/Partners";
import Process from "./sections/Process";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import LeadMagnet from "./sections/LeadMagnet";
import ReviewForm from "./sections/ReviewForm";
import Reviews from "./sections/Reviews";
import PainFlip from "./sections/PainFlip";
import Articles from "./sections/Articles";

export const metadata = {
  title: "Эксперт в области безопасности и предотвращения потерь Вадим Елисеев | Елисеев Консалт",
  description: "Услуги по предотвращению потерь и безопасности в области Fashion, Food, FMCG",
  keywords: [
    "организация безопасности",
    "аудит безопасности",
    "системы видеонаблюдения",
    "антикражные системы",
  ],
  openGraph: {
    title: "Эксперт в области безопасности и предотвращения потерь | Елисеев Вадим",
    description: "Эксперт по комплексной безопасности бизнеса",
    url: "https://skazhi-poteryam.net",
    type: "website",
  },
  alternates: {
    canonical: "https://skazhi-poteryam.net",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Experience />
      {/* <Partners /> */}
      <Process />
      {/* <Pricing /> */}
      <Articles/>
      <Reviews />
      <ReviewForm />
      <LeadMagnet />
      <PainFlip />
      <Contact />
    </>
  );
}
