"use client"

import {
  ArrowRight,
  BarChart3,
  Bot,
  Calculator,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Gauge,
  Layers3,
  LockKeyhole,
  Menu,
  PackageCheck,
  Rocket,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  UsersRound,
  WandSparkles,
  X,
  Zap
} from "lucide-react"
import { useState } from "react"

const features = [
  {
    icon: Calculator,
    title: "Экономика товара",
    text: "Маржа, комиссии, логистика, реклама и чистая прибыль без ручных таблиц.",
    metric: "до 4 мин"
  },
  {
    icon: WandSparkles,
    title: "ИИ-карточки",
    text: "Заголовки, описания, SEO-блоки и УТП под WB и Ozon в едином стиле.",
    metric: "5+ форматов"
  },
  {
    icon: SearchCheck,
    title: "Аудит конверсии",
    text: "Проверка фото, текста, выгоды, структуры и сильных мест конкурентов.",
    metric: "100-бальная оценка"
  },
  {
    icon: Gauge,
    title: "Контроль конкурентов",
    text: "Сравнение цены, оффера и визуальной подачи с понятным планом действий.",
    metric: "топ-5 рядом"
  }
]

const workflow = [
  { title: "Добавьте товар", text: "Вставьте ссылку, фото или базовые данные товара." },
  { title: "Получите разбор", text: "ИИ покажет прибыль, SEO, риски и слабые места карточки." },
  { title: "Соберите улучшения", text: "Сгенерируйте описание, инфографику и план правок." },
  { title: "Запускайте рост", text: "Сравнивайте с конкурентами и улучшайте карточку итерациями." }
]

const pricingPlans = [
  {
    name: "Бесплатно",
    price: "0 ₽",
    period: "",
    subtitle: "Для знакомства",
    button: "Начать бесплатно",
    icon: Rocket,
    popular: false,
    features: [
      { text: "10 запросов к ИИ в день" },
      { text: "Калькулятор прибыли" },
      { text: "Базовая генерация описаний" },
      { text: "Стартовый аудит карточки" },
      { text: "Без мониторинга конкурентов", disabled: true }
    ]
  },
  {
    name: "Базовый",
    price: "490 ₽",
    yearlyPrice: "4 704 ₽",
    period: "/мес",
    subtitle: "Для первых продаж",
    button: "Выбрать план",
    icon: ShoppingBag,
    popular: false,
    features: [
      { text: "Анализ карточек с фото" },
      { text: "SEO и тексты для WB/Ozon" },
      { text: "История проверок" },
      { text: "Больше ИИ-запросов" },
      { text: "Telegram-уведомления" }
    ]
  },
  {
    name: "Профи",
    price: "1490 ₽",
    yearlyPrice: "14 304 ₽",
    period: "/мес",
    subtitle: "Для роста и контроля",
    button: "Выбрать план",
    icon: TrendingUp,
    popular: true,
    features: [
      { text: "Полный анализ конкурентов" },
      { text: "Отслеживание цен и карточек" },
      { text: "ИИ-аудит с планом действий" },
      { text: "Генерация инфографики" },
      { text: "Приоритетные лимиты" }
    ]
  },
  {
    name: "Команда",
    price: "4990 ₽",
    yearlyPrice: "47 904 ₽",
    period: "/мес",
    subtitle: "Для агентств",
    button: "Выбрать план",
    icon: UsersRound,
    popular: false,
    features: [
      { text: "Рабочее пространство" },
      { text: "Несколько пользователей" },
      { text: "Общие проекты" },
      { text: "Роли и права доступа" },
      { text: "API и повышенные лимиты" }
    ]
  }
]

const faqs = [
  {
    q: "Сервис подходит для Wildberries и Ozon?",
    a: "Да. Главные сценарии сделаны под продавцов WB и Ozon: прибыль, SEO, описания, карточки, конкуренты и визуальная подача."
  },
  {
    q: "Можно пользоваться без опыта в маркетплейсах?",
    a: "Да. MarketHelper переводит сложные метрики в простые рекомендации: что изменить, почему это важно и с чего начать."
  },
  {
    q: "Это уже можно развивать как SaaS?",
    a: "Да. В проекте есть тарифы, dashboard, лимиты, AI-инструменты и база для дальнейшего подключения платежей и мониторинга."
  }
]

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f6ff] text-slate-950">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/78 backdrop-blur-2xl">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="MarketHelper">
            <span className="brand-logo brand-logo-large" />
            <div>
              <div className="text-xl font-black tracking-tight">MarketHelper</div>
              <div className="text-xs font-semibold text-slate-500">AI platform for sellers</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold text-slate-600 lg:flex">
            <a href="#features" className="transition hover:text-violet-700">Возможности</a>
            <a href="#workflow" className="transition hover:text-violet-700">Как работает</a>
            <a href="#pricing" className="transition hover:text-violet-700">Тарифы</a>
            <a href="#faq" className="transition hover:text-violet-700">FAQ</a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="/dashboard" className="rounded-2xl px-5 py-3 font-black text-slate-700 hover:bg-slate-100">Войти</a>
            <a href="/dashboard" className="btn-primary rounded-2xl">Начать бесплатно <ArrowRight size={18} /></a>
          </div>

          <button type="button" onClick={() => setMenuOpen(true)} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 lg:hidden" aria-label="Открыть меню">
            <Menu size={23} />
          </button>
        </div>
      </header>

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}

      <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_16%_14%,rgba(124,58,237,.26),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(6,182,212,.20),transparent_26%),linear-gradient(180deg,#ffffff_0%,#f4f6ff_100%)]">
        <div className="absolute left-1/2 top-16 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 -z-10 h-32 bg-gradient-to-t from-[#f4f6ff] to-transparent" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:pb-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/90 px-4 py-2 text-sm font-black text-violet-700 shadow-sm shadow-violet-100">
              <Sparkles size={17} />
              Dashboard, который говорит продавцу, что делать дальше
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1] tracking-[-0.06em] text-slate-950 sm:text-6xl lg:text-[82px]">
              AI-штаб для роста продаж на WB и Ozon
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-600 sm:text-xl">
              MarketHelper превращает хаос карточек, цен, SEO и конкурентов в понятный план: что исправить сегодня, чтобы товар выглядел дороже и продавался увереннее.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/dashboard" className="btn-primary min-h-[60px] rounded-2xl px-7 text-base">Открыть dashboard <ArrowRight size={20} /></a>
              <a href="#features" className="btn-outline min-h-[60px] rounded-2xl bg-white px-7 text-base">Посмотреть возможности <ChevronRight size={20} /></a>
            </div>
            <div className="mt-9 grid max-w-2xl grid-cols-3 gap-3">
              <HeroStat value="87/100" label="скоринг карточки" />
              <HeroStat value="36%" label="пример маржи" />
              <HeroStat value="5 мин" label="до плана правок" />
            </div>
          </div>

          <HeroDashboardMock />
        </div>
      </section>

      <section className="relative -mt-6 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 rounded-[32px] border border-white bg-white/78 p-3 shadow-xl shadow-slate-200/60 backdrop-blur md:grid-cols-3">
            <ProofItem icon={Star} title="Для запуска" text="Быстро понять, стоит ли товар внимания." />
            <ProofItem icon={Target} title="Для роста" text="Увидеть слабые места карточки и оффера." />
            <ProofItem icon={Layers3} title="Для команды" text="Собрать процессы в одном dashboard." />
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#f4f6ff] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Возможности" title="Не просто набор кнопок, а рабочий контур продавца" text="Главная стала сильнее визуально: больше воздуха, контраста, понятные сценарии и ощущение полноценного SaaS-продукта." center />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((item) => <FeatureCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[.92fr_1.08fr] lg:px-8">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
              <PackageCheck size={17} />
              От идеи до улучшенной карточки
            </div>
            <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">Пользователь сразу видит ценность продукта</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
              Мы убрали ощущение обычного лендинга и добавили продуктовую подачу: dashboard-макет, метрики, инсайты, сценарии и CTA в нужных местах.
            </p>
            <a href="/dashboard" className="btn-primary mt-8 inline-flex rounded-2xl">Попробовать сейчас <ArrowRight size={18} /></a>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-violet-100 to-cyan-100 blur-xl" />
            <div className="relative grid gap-4 rounded-[34px] border border-slate-200 bg-slate-50 p-4 sm:p-5">
              {workflow.map((item, index) => <WorkflowStep key={item.title} number={index + 1} {...item} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-black text-violet-200">
                <Bot size={17} />
                AI-рекомендации без воды
              </div>
              <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">Каждый анализ заканчивается конкретным действием</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">Не просто “улучшите SEO”, а список точечных правок: какие ключи добавить, какой слайд усилить, где теряется маржа и чем конкурент выглядит убедительнее.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DarkInsight title="Переписать первый экран" text="Добавить выгоду в заголовок и цифру на обложку." />
              <DarkInsight title="Усилить SEO" text="Внести частотные ключи в первые 400 символов." />
              <DarkInsight title="Проверить цену" text="Сравнить с топ-5 и оценить запас по марже." />
              <DarkInsight title="Собрать инфографику" text="Подготовить слайды с выгодами, составом и сценарием использования." />
            </div>
          </div>
        </div>
      </section>

      <PricingSection />

      <section className="relative overflow-hidden bg-white py-16 sm:py-24">
        <div className="absolute left-[-12%] top-10 h-72 w-72 rounded-full bg-violet-100 blur-3xl" />
        <div className="absolute right-[-10%] bottom-0 h-80 w-80 rounded-full bg-cyan-100 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 grid grid-cols-1 gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-3 text-sm font-black uppercase tracking-wide text-violet-700">Почему выглядит дороже</div>
              <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">После тарифов теперь есть сильное продолжение, а не пустой хвост</h2>
            </div>
            <p className="text-lg font-medium leading-8 text-slate-600">
              Нижний блок собран как продуктовая история: доверие, сценарии применения, ответы на вопросы и финальный экран с ощущением полноценной SaaS-платформы.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <TrustCard icon={ShieldCheck} title="Спокойный старт" text="Пользователь понимает, что можно попробовать сервис без риска и без сложной настройки." />
            <TrustCard icon={Layers3} title="Системная работа" text="Карточка, цена, SEO, визуал и конкуренты связаны в один рабочий процесс." />
            <TrustCard icon={Zap} title="Быстрый результат" text="Каждый экран ведёт к действию: исправить, проверить, усилить или запустить." />
          </div>
        </div>
      </section>

      <section id="faq" className="relative overflow-hidden border-y border-slate-200 bg-[#f4f6ff] py-16 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-3 text-sm font-black uppercase tracking-wide text-violet-700">FAQ</div>
            <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">Вопросы, которые снимают сомнения перед стартом</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
              Блок стал визуально плотнее: слева смысл, справа карточки с ответами. Так страница не проседает после тарифов.
            </p>
            <div className="mt-7 rounded-[30px] border border-white bg-white/80 p-5 shadow-xl shadow-slate-200/60 backdrop-blur">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white"><Bot size={26} /></div>
                <div>
                  <div className="font-black">AI-помощник внутри dashboard</div>
                  <div className="text-sm font-semibold leading-6 text-slate-500">Подсказывает следующие действия по карточке</div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {faqs.map((item, index) => (
              <div key={item.q} className="group rounded-[32px] border border-white bg-white p-6 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-100/70">
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-sm font-black text-violet-700">0{index + 1}</div>
                  <div>
                    <div className="mb-2 text-lg font-black tracking-tight">{item.q}</div>
                    <div className="leading-7 text-slate-600">{item.a}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-16 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[46px] bg-slate-950 p-6 text-white shadow-2xl shadow-violet-200 sm:p-10 lg:p-12">
            <div className="absolute left-[-80px] top-[-80px] h-80 w-80 rounded-full bg-violet-500/40 blur-3xl" />
            <div className="absolute right-[-80px] bottom-[-100px] h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.10),transparent_38%,rgba(124,58,237,.18))]" />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-violet-100">
                  <Sparkles size={17} /> Финальный CTA
                </div>
                <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">Запустите первую проверку карточки и получите план улучшений</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                  Сервис должен ощущаться как инструмент, в который хочется зайти сразу. Поэтому финальный экран теперь выглядит как продолжение dashboard, а не обычная плашка.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="/dashboard" className="inline-flex min-h-[58px] items-center justify-center gap-2 rounded-2xl bg-white px-7 font-black text-violet-700 shadow-xl shadow-white/10">
                    Начать бесплатно <ArrowRight size={20} />
                  </a>
                  <a href="#pricing" className="inline-flex min-h-[58px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-7 font-black text-white hover:bg-white/15">
                    Вернуться к тарифам <ChevronRight size={20} />
                  </a>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="rounded-[30px] border border-white/10 bg-white/[0.07] p-5 backdrop-blur">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="font-black">Готовность карточки</div>
                    <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-black text-emerald-200">+18%</div>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[82%] rounded-full bg-gradient-to-r from-violet-300 to-cyan-200" /></div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm font-bold text-slate-300">
                    <div className="rounded-2xl bg-white/5 p-3">SEO<br /><span className="text-white">92%</span></div>
                    <div className="rounded-2xl bg-white/5 p-3">Маржа<br /><span className="text-white">36%</span></div>
                    <div className="rounded-2xl bg-white/5 p-3">Риск<br /><span className="text-white">низкий</span></div>
                  </div>
                </div>
                <div className="rounded-[30px] border border-white/10 bg-white/[0.07] p-5 backdrop-blur">
                  <div className="mb-3 font-black">Следующие действия</div>
                  <div className="space-y-3 text-sm font-bold text-slate-200">
                    <div className="flex gap-3"><Check className="mt-0.5 text-emerald-300" size={18} /> Усилить первый слайд выгодой</div>
                    <div className="flex gap-3"><Check className="mt-0.5 text-emerald-300" size={18} /> Добавить ключи в описание</div>
                    <div className="flex gap-3"><Check className="mt-0.5 text-emerald-300" size={18} /> Сравнить цену с топ-5</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm font-semibold text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div>© 2026 MarketHelper</div>
          <div className="flex flex-wrap justify-center gap-5">
            <a href="#features">Возможности</a>
            <a href="#pricing">Тарифы</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/admin">Admin</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

function MobileMenu({ onClose }) {
  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button type="button" className="absolute inset-0 bg-slate-950/50" onClick={onClose} aria-label="Закрыть меню" />
      <div className="absolute right-0 top-0 h-full w-[86vw] max-w-sm bg-white p-6 shadow-2xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="text-xl font-black">MarketHelper</div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100" aria-label="Закрыть меню">
            <X size={22} />
          </button>
        </div>
        <div className="space-y-3">
          {[
            ["features", "Возможности"],
            ["workflow", "Как работает"],
            ["pricing", "Тарифы"],
            ["faq", "FAQ"]
          ].map(([id, label]) => (
            <a key={id} onClick={onClose} href={`#${id}`} className="block rounded-2xl bg-slate-50 p-4 font-black">
              {label}
            </a>
          ))}
          <a href="/dashboard" className="btn-primary mt-5 w-full rounded-2xl">Начать бесплатно <ArrowRight size={18} /></a>
        </div>
      </div>
    </div>
  )
}

function HeroDashboardMock() {
  return (
    <div className="relative lg:translate-y-4">
      <div className="absolute -inset-5 rounded-[44px] bg-gradient-to-br from-violet-300/70 via-white to-cyan-200/70 blur-2xl" />
      <div className="relative overflow-hidden rounded-[36px] border border-white bg-white/92 p-4 shadow-2xl shadow-violet-200/80 backdrop-blur sm:p-6">
        <div className="mb-4 flex items-center justify-between rounded-[28px] bg-slate-950 p-5 text-white">
          <div>
            <div className="text-sm font-bold text-slate-400">Seller Score</div>
            <div className="mt-1 text-5xl font-black tracking-tight">87</div>
            <div className="mt-2 text-sm font-bold text-emerald-300">+18 пунктов после правок</div>
          </div>
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/10">
            <div className="absolute inset-2 rounded-full border-[10px] border-violet-400" />
            <Target className="relative text-violet-100" size={30} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <MiniScore label="SEO" value="92%" />
          <MiniScore label="Маржа" value="36%" />
          <MiniScore label="Риск" value="низк." />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-[26px] border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><BarChart3 size={25} /></div>
              <div>
                <div className="font-black">План улучшений</div>
                <div className="text-sm font-semibold text-slate-500">3 приоритетных действия</div>
              </div>
            </div>
            <div className="space-y-3">
              <Insight text="Добавить 6 SEO-ключей в первые 400 символов" />
              <Insight text="Усилить первый слайд выгодой и цифрой" />
              <Insight text="Проверить цену против топ-5 конкурентов" />
            </div>
          </div>
          <div className="grid gap-4">
            <DashboardPreviewCard icon={FileText} title="Описание" value="готово" />
            <DashboardPreviewCard icon={TrendingUp} title="Прибыль" value="1 092 ₽" />
          </div>
        </div>
      </div>
    </div>
  )
}

function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState("monthly")

  return (
    <section id="pricing" className="mh-pricing-shot-section">
      <div className="mh-pricing-shot-orb mh-pricing-shot-orb-left" />
      <div className="mh-pricing-shot-orb mh-pricing-shot-orb-right" />
      <div className="mh-pricing-shot-container">
        <div className="mh-pricing-shot-header">
          <div className="mh-pricing-shot-pill"><Sparkles size={16} /> Тарифы без лишней сложности</div>
          <h2 className="mh-pricing-shot-title">Выберите тариф под вашу задачу</h2>
          <p className="mh-pricing-shot-subtitle">Начните бесплатно, а когда появится регулярная работа с карточками — подключите аналитику, мониторинг конкурентов и командный доступ.</p>
          <div className="mh-pricing-shot-toggle" aria-label="Период оплаты">
            <button
              type="button"
              aria-pressed={billingPeriod === "monthly"}
              onClick={() => setBillingPeriod("monthly")}
              className={billingPeriod === "monthly" ? "mh-pricing-shot-toggle-active" : "mh-pricing-shot-toggle-muted"}
            >
              Оплата за месяц
            </button>
            <button
              type="button"
              aria-pressed={billingPeriod === "yearly"}
              onClick={() => setBillingPeriod("yearly")}
              className={billingPeriod === "yearly" ? "mh-pricing-shot-toggle-active" : "mh-pricing-shot-toggle-muted"}
            >
              Оплата за год <span>−20%</span>
            </button>
          </div>
        </div>
        <div className="mh-pricing-shot-grid">
          {pricingPlans.map((plan) => <PricingCard key={plan.name} plan={plan} billingPeriod={billingPeriod} />)}
        </div>
        <div className="mh-pricing-shot-note">
          <div>
            <div className="mh-pricing-shot-note-kicker">Лучший выбор</div>
            <div className="mh-pricing-shot-note-title">«Профи» закрывает главную боль продавца: что именно исправить в карточке и цене</div>
            <div className="mh-pricing-shot-note-text">В тариф входит конкурентный анализ, AI-аудит, отслеживание изменений и понятный план действий без ручных таблиц.</div>
          </div>
          <a href="/dashboard" className="mh-pricing-shot-note-button">Открыть dashboard <ArrowRight size={18} /></a>
        </div>
        <div className="mh-pricing-shot-trust">
          <TrustItem icon={ShieldCheck} title="Без скрытых платежей" text="Понятные лимиты и прозрачные тарифы" />
          <TrustItem icon={Clock} title="Можно отменить в любой момент" text="Подписка управляется в личном кабинете" />
          <TrustItem icon={LockKeyhole} title="Готово под безопасную оплату" text="Структура подготовлена для платежного сценария" />
        </div>
      </div>
    </section>
  )
}

function PricingCard({ plan, billingPeriod }) {
  const Icon = plan.icon
  const hasYearlyPrice = billingPeriod === "yearly" && plan.yearlyPrice
  const price = hasYearlyPrice ? plan.yearlyPrice : plan.price
  const period = hasYearlyPrice ? "/год" : plan.period

  return (
    <div className={plan.popular ? "mh-shot-plan mh-shot-plan-popular" : "mh-shot-plan"}>
      {plan.popular && <div className="mh-shot-badge">Популярный</div>}
      <div className="mh-shot-icon"><Icon size={28} strokeWidth={2.4} /></div>
      <div className="mh-shot-subtitle">{plan.subtitle}</div>
      <div className="mh-shot-price-row">
        <div className="mh-shot-price">{price}</div>
        {period && <div className="mh-shot-period">{period}</div>}
      </div>
      <div className="mh-shot-name">{plan.name}</div>
      {hasYearlyPrice && <div className="mh-shot-saving">Экономия 20% при оплате за год</div>}
      <div className="mh-shot-line" />
      <div className="mh-shot-features">
        {plan.features.map((feature) => <PricingFeature key={feature.text} disabled={feature.disabled}>{feature.text}</PricingFeature>)}
      </div>
      <a href="/dashboard" className={plan.popular ? "mh-shot-button mh-shot-button-primary" : "mh-shot-button"}>{plan.button}</a>
    </div>
  )
}

function PricingFeature({ children, disabled = false }) {
  return (
    <div className={disabled ? "mh-shot-feature mh-shot-feature-disabled" : "mh-shot-feature"}>
      <span className="mh-shot-check">{disabled ? "×" : "✓"}</span>
      <span>{children}</span>
    </div>
  )
}

function TrustItem({ icon: Icon, title, text }) {
  return (
    <div className="mh-shot-trust-item">
      <div className="mh-shot-trust-icon"><Icon size={25} strokeWidth={2.3} /></div>
      <div>
        <div className="mh-shot-trust-title">{title}</div>
        <div className="mh-shot-trust-text">{text}</div>
      </div>
    </div>
  )
}

function HeroStat({ value, label }) {
  return (
    <div className="rounded-3xl border border-white bg-white/80 p-4 shadow-sm backdrop-blur">
      <div className="text-2xl font-black text-violet-700">{value}</div>
      <div className="text-sm font-semibold leading-5 text-slate-500">{label}</div>
    </div>
  )
}

function ProofItem({ icon: Icon, title, text }) {
  return (
    <div className="flex items-center gap-4 rounded-[26px] bg-white p-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-700"><Icon size={23} /></div>
      <div>
        <div className="font-black">{title}</div>
        <div className="text-sm font-semibold leading-6 text-slate-500">{text}</div>
      </div>
    </div>
  )
}

function MiniScore({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3">
      <div className="mb-1 text-xs font-bold text-slate-500">{label}</div>
      <div className="font-black text-violet-700">{value}</div>
    </div>
  )
}

function DashboardPreviewCard({ icon: Icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <Icon className="mb-3 text-violet-600" size={22} />
      <div className="mb-1 text-sm font-semibold text-slate-500">{title}</div>
      <div className="text-xl font-black">{value}</div>
    </div>
  )
}

function SectionHeader({ eyebrow, title, text, center = false }) {
  return (
    <div className={center ? "mx-auto mb-10 max-w-3xl text-center" : "mb-10 max-w-3xl"}>
      <div className="mb-3 text-sm font-black uppercase tracking-wide text-violet-700">{eyebrow}</div>
      <h2 className="mb-4 text-3xl font-black tracking-[-0.04em] sm:text-5xl">{title}</h2>
      <p className="text-lg font-medium leading-8 text-slate-600">{text}</p>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, text, metric }) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-100">
      <div className="absolute right-0 top-0 h-28 w-28 translate-x-8 -translate-y-8 rounded-full bg-violet-50 transition group-hover:bg-violet-100" />
      <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
        <Icon size={27} />
      </div>
      <div className="relative mb-2 text-lg font-black">{title}</div>
      <div className="relative leading-7 text-slate-600">{text}</div>
      <div className="relative mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">{metric}</div>
    </div>
  )
}

function WorkflowStep({ number, title, text }) {
  return (
    <div className="flex gap-4 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">{number}</div>
      <div>
        <div className="text-lg font-black leading-7">{title}</div>
        <div className="mt-1 leading-6 text-slate-600">{text}</div>
      </div>
    </div>
  )
}

function DarkInsight({ title, text }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-200"><Check size={20} /></div>
      <div className="text-lg font-black">{title}</div>
      <div className="mt-2 leading-7 text-slate-300">{text}</div>
    </div>
  )
}

function TrustCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-[30px] border border-slate-200 bg-slate-50 p-6">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-sm"><Icon size={27} /></div>
      <div className="mb-2 text-xl font-black">{title}</div>
      <div className="leading-7 text-slate-600">{text}</div>
    </div>
  )
}

function Insight({ text }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-white p-3 text-sm font-bold text-slate-700">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check size={14} /></span>
      <span>{text}</span>
    </div>
  )
}
