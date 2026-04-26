import CounterpartyCheck from "./CounterpartyCheck";

export const metadata = {
  title: "Проверка контрагента | Елисеев Консалт",
  description: "Проверка контрагентов для ритейла. Быстрая и точная оценка рисков.",
  openGraph: {
    title: "Проверка контрагента | Елисеев Консалт",
    description: "Проверка контрагентов для ритейла.",
    url: "https://skazhi-poteryam.net/counterparty-check",
    type: "website",
  },
  alternates: {
    canonical: "https://skazhi-poteryam.net/counterparty-check",
  },
};

export default function Page() {
  return <CounterpartyCheck />;
}
