"use client"

import { PLANS } from "../../lib/plans"

export default function BillingPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <h1 className="text-5xl font-black mb-4">Тарифы</h1>
          <p className="text-slate-600 text-lg">
            Выберите подходящий тариф для вашего магазина.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
          {Object.entries(PLANS).map(([key, plan]) => (
            <div key={key} className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="text-sm font-black text-violet-600 mb-2 uppercase">
                {plan.name}
              </div>

              <div className="text-4xl font-black mb-5">
                {plan.aiDailyLimit === 999999
                  ? "∞"
                  : plan.aiDailyLimit}
              </div>

              <div className="text-slate-500 mb-5">
                запросов к ИИ в день
              </div>

              <div className="space-y-2 mb-8">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl bg-slate-50 px-4 py-3 text-sm"
                  >
                    {feature}
                  </div>
                ))}
              </div>

              <button className="w-full min-h-[52px] rounded-2xl bg-violet-600 text-white font-black hover:bg-violet-700 transition">
                Выбрать
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
