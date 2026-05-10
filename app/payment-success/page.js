export default function PaymentSuccessPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-xl w-full rounded-[32px] bg-white border border-slate-200 p-8 text-center shadow-sm">
        <div className="brand-logo mx-auto mb-5" />
        <h1 className="text-3xl font-black mb-4">Оплата обрабатывается</h1>
        <p className="text-slate-600 leading-7 mb-6">
          Если платеж прошёл успешно, Pro активируется автоматически после webhook от ЮKassa.
          Обычно это занимает несколько секунд.
        </p>
        <a href="/dashboard" className="btn-primary inline-flex">
          Вернуться в dashboard
        </a>
      </div>
    </main>
  )
}
