export const metadata = {
  title: "AI инструменты для маркетплейсов | MarketHelper",
  description: "Набор AI-инструментов для продавцов Wildberries и Ozon: SEO, аналитика, мониторинг и инфографика."
}

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-violet-50 px-6 py-20">
      <section className="max-w-5xl mx-auto text-center">
        <div className="inline-flex rounded-full bg-violet-100 text-violet-700 px-4 py-2 text-sm font-black mb-6">
          MarketHelper AI
        </div>
        <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-slate-950 mb-6">
          AI инструменты для маркетплейсов
        </h1>
        <p className="text-xl text-slate-600 font-bold leading-8 max-w-3xl mx-auto mb-10">
          Набор AI-инструментов для продавцов Wildberries и Ozon: SEO, аналитика, мониторинг и инфографика.
        </p>
        <a href="/dashboard" className="inline-flex rounded-2xl bg-violet-600 text-white px-8 py-4 font-black text-lg">
          Попробовать бесплатно
        </a>
      </section>

      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 mt-20">
        {["AI анализ", "Рекомендации", "Рост продаж"].map((item) => (
          <div key={item} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-black mb-3">{item}</h2>
            <p className="text-slate-600 font-medium leading-7">
              MarketHelper помогает продавцам быстрее улучшать карточки товаров и принимать решения на основе AI.
            </p>
          </div>
        ))}
      </section>

      <section className="max-w-4xl mx-auto mt-20">
        <h2 className="text-3xl font-black text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h3 className="font-black mb-2">Для каких маркетплейсов подходит?</h3>
            <p className="text-slate-600">Для Wildberries и Ozon. Архитектура позволяет добавить другие площадки.</p>
          </div>
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h3 className="font-black mb-2">Можно ли использовать бесплатно?</h3>
            <p className="text-slate-600">Да, есть бесплатный тариф с ограниченными AI-запросами.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
