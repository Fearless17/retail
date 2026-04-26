export const metadata = {
  title: "Согласие на обработку персональных данных | Елисеев Консалт",
  description:
    "Согласие на обработку персональных данных в соответствии с Федеральным законом №152-ФЗ.",
  alternates: {
    canonical: "https://skazhi-poteryam.net/data-consent",
  },
};

export default function DataConsentPage() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-4 py-10">
      <div className="max-w-4xl mx-auto bg-[#252525] rounded-2xl shadow-xl p-8 md:p-10 border border-white/10">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Согласие на обработку персональных данных
        </h1>

        <p className="text-sm text-white/60 mb-6">
          Дата обновления: <span className="font-medium">09.04.2026</span>
        </p>

        <section className="space-y-4 mb-8">
          <p>
            Настоящим я, заполняя формы на сайте{" "}
            <span className="text-[#c8f03c]">https://skazhi-poteryam.net</span>,
            свободно, своей волей и в своём интересе даю согласие индивидуальному
            предпринимателю Елисееву В.В. (далее — «Оператор») на обработку моих
            персональных данных в соответствии с Федеральным законом №152‑ФЗ
            «О персональных данных».
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            1. Персональные данные, на обработку которых даётся согласие
          </h2>
          <ul className="list-disc pl-6 space-y-1 text-white/80">
            <li>ФИО;</li>
            <li>контактный телефон;</li>
            <li>адрес электронной почты;</li>
            <li>должность и название компании;</li>
            <li>иные данные, указанные пользователем в формах сайта.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            2. Цели обработки персональных данных
          </h2>
          <ul className="list-disc pl-6 space-y-1 text-white/80">
            <li>обработка входящих запросов пользователей;</li>
            <li>подготовка и направление коммерческих предложений;</li>
            <li>ведение деловой переписки;</li>
            <li>предоставление консультаций и информации об услугах;</li>
            <li>улучшение качества работы сайта и сервисов;</li>
            <li>выполнение требований законодательства РФ.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            3. Действия с персональными данными
          </h2>
          <p className="mb-2">Оператор вправе осуществлять следующие действия:</p>
          <ul className="list-disc pl-6 space-y-1 text-white/80">
            <li>сбор, запись, систематизацию;</li>
            <li>накопление, хранение, уточнение (обновление);</li>
            <li>использование, передачу (при необходимости);</li>
            <li>обезличивание, блокирование, удаление;</li>
            <li>уничтожение персональных данных.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            4. Передача персональных данных третьим лицам
          </h2>
          <p className="mb-2">
            Передача допускается только в следующих случаях:
          </p>
          <ul className="list-disc pl-6 space-y-1 text-white/80">
            <li>для обработки запроса пользователя;</li>
            <li>для исполнения договора или подготовки к его заключению;</li>
            <li>по требованию государственных органов;</li>
            <li>партнёрам и подрядчикам, участвующим в реализации проектов.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            5. Срок действия согласия
          </h2>
          <p className="text-white/80">
            Согласие действует до момента его отзыва пользователем. Отзыв
            согласия возможен путём направления уведомления на электронную почту
            Оператора.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            6. Контактная информация Оператора
          </h2>
          <ul className="list-disc pl-6 space-y-1 text-white/80">
            <li>ИП Елисеев В.В.</li>
            <li>E‑mail: <span className="text-[#c8f03c]">expert@argusprotect.ru</span></li>
            <li>Телефон: <span className="text-[#c8f03c]">+7 901 779-51-62</span></li>
            <li>Адрес: <span className="text-[#c8f03c]">г. Москва, ул. Остафьевская, дом 8, к.1</span></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            7. Подтверждение согласия
          </h2>
          <p className="text-white/80">
            Отправляя данные через формы на сайте, пользователь подтверждает, что
            ознакомлен с настоящим документом и даёт согласие на обработку своих
            персональных данных.
          </p>
        </section>
      </div>
    </main>
  );
}
