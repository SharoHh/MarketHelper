"use client"

import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import JSZip from "jszip"
import EmptyStateBox from "../../components/EmptyState"
import SkeletonCard from "../../components/SkeletonCard"
import OnboardingHint from "../../components/OnboardingHint"
import { supabase } from "../lib/supabaseClient"

import {
  Calculator,
  FileText,
  WandSparkles,
  History,
  LogIn,
  LogOut,
  Moon,
  Sun,
  Bell,
  Menu,
  X,
  Star,
  Gem,
  ArrowRight,
  Trash2,
  SearchCheck,
  Gauge,
  Copy,
  Check,
  Save,
  Zap,
  Sparkles,
  LayoutDashboard,
  HelpCircle,
  BadgeRussianRuble,
  BookOpen,
  Link,
  Lightbulb,
  Mail,
  BarChart3,
  Rocket,
  PackageCheck,
  Download,
  FolderOpen,
  Archive,
  Eye,
  Database,
  RefreshCw,
  Radar,
  TrendingDown,
  Activity,
  Megaphone,
  CircleAlert,
  CheckCheck
} from "lucide-react"

const COMMISSION = { wb: 0.2, ozon: 0.15 }

export default function Home() {
  const [platform, setPlatform] = useState("wb")
  const [dark, setDark] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [credits, setCredits] = useState(23)
  const [copied, setCopied] = useState("")
  const [saved, setSaved] = useState(false)
  const [user, setUser] = useState(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMessage, setAuthMessage] = useState("")
  const [email, setEmail] = useState("")
  const [historyItems, setHistoryItems] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)
  const [plan, setPlan] = useState("free")
  const [billingPeriod, setBillingPeriod] = useState("monthly")
  const [usage, setUsage] = useState({ ai_requests: 0 })
  const [limitMessage, setLimitMessage] = useState("")
  const [parserUrl, setParserUrl] = useState("")
  const [parserLoading, setParserLoading] = useState(false)
  const [parsedCard, setParsedCard] = useState(null)
  const [parsedAnalysis, setParsedAnalysis] = useState(null)
  const [trackingUrl, setTrackingUrl] = useState("")
  const [trackingTitle, setTrackingTitle] = useState("")
  const [trackingLoading, setTrackingLoading] = useState(false)
  const [trackingMessage, setTrackingMessage] = useState("")
  const [trackedПрофиducts, setTrackedПрофиducts] = useState([])
  const [photoFile, setPhotoFile] = useState(null)
  const [photoPreview, setPhotoPreview] = useState("")
  const [photoLoading, setPhotoLoading] = useState(false)
  const [photoResult, setPhotoResult] = useState(null)
  const [infographicFile, setInfographicFile] = useState(null)
  const [infographicPreview, setInfographicPreview] = useState("")
  const [infographicPlatform, setInfographicPlatform] = useState("wb")
  const [infographicStyle, setInfographicStyle] = useState("clean")
  const [infographicLoading, setInfographicLoading] = useState(false)
  const [infographicResult, setInfographicResult] = useState(null)
  const [autopilotUrl, setAutopilotUrl] = useState("")
  const [autopilotFile, setAutopilotFile] = useState(null)
  const [autopilotPreview, setAutopilotPreview] = useState("")
  const [autopilotPlatform, setAutopilotPlatform] = useState("wb")
  const [autopilotStyle, setAutopilotStyle] = useState("clean")
  const [autopilotLoading, setAutopilotLoading] = useState(false)
  const [autopilotStep, setAutopilotStep] = useState("")
  const [autopilotResult, setAutopilotResult] = useState(null)
  const [marketplaceUrl, setMarketplaceUrl] = useState("")
  const [marketplaceParseLoading, setMarketplaceParseLoading] = useState(false)
  const [marketplaceProduct, setMarketplaceProduct] = useState(null)
  const [competitorMonitorUrl, setCompetitorMonitorUrl] = useState("")
  const [competitors, setCompetitors] = useState([])
  const [competitorChanges, setCompetitorChanges] = useState([])
  const [competitorsLoading, setCompetitorsLoading] = useState(false)
  const [competitorActionLoading, setCompetitorActionLoading] = useState("")
  const [alerts, setAlerts] = useState([])
  const [alertsUnread, setAlertsUnread] = useState(0)
  const [alertsLoading, setAlertsLoading] = useState(false)
  const [automationLoading, setAutomationLoading] = useState(false)
  const [projects, setProjects] = useState([])
  const [projectsLoading, setProjectsLoading] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [projectTitle, setProjectTitle] = useState("")
  const [usageStatus, setUsageStatus] = useState(null)
  const [usageLoading, setUsageLoading] = useState(false)
  const [infographicImage, setInfographicImage] = useState("")
  const [infographicImageLoading, setInfographicImageLoading] = useState(false)
  const [infographicSlidesImages, setInfographicSlidesImages] = useState([])
  const [infographicSlidesLoading, setInfographicSlidesLoading] = useState(false)
  const [backgroundRemovedImage, setBackgroundRemovedImage] = useState("")
  const [backgroundRemoving, setBackgroundRemoving] = useState(false)



  const [form, setForm] = useState({
    price: "2990",
    cost: "1200",
    logistics: "250",
    extra: "100"
  })

  const [generator, setGenerator] = useState({
    product: "Женская сумка через плечо",
    advantages: "лёгкая, вместительная, стильная, подходит на каждый день",
    tone: "selling"
  })

  const [generatedDescription, setGeneratedDescription] = useState("")
  const [generatedTitle, setGeneratedTitle] = useState("")

  const [analysisTitle, setAnalysisTitle] = useState("Женская сумка через плечо")
  const [analysisDescription, setAnalysisDescription] = useState("Стильная женская сумка через плечо для повседневного использования. Лёгкая, удобная, вместительная.")
  const [analysisFeatures, setAnalysisFeatures] = useState("Материал: экокожа. Цвет: чёрный. Размер: средний. Ремень регулируется.")
  const [analysisResult, setAnalysisResult] = useState(null)
  const [analysisLoading, setAnalysisLoading] = useState(false)
  const [improveLoading, setImproveLoading] = useState(false)

  const [competitorUrl, setCompetitorUrl] = useState("")
  const [competitorResult, setCompetitorResult] = useState(null)
  const [competitorLoading, setCompetitorLoading] = useState(false)

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })
return () => listener?.subscription?.unsubscribe()
  }, [])

  useEffect(() => {
    async function autoLoadTrackedПрофиducts() {
      if (!user || !supabase) return

      const { data } = await supabase
        .from("tracked_products")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(10)

      setTrackedПрофиducts(data || [])
    }

    if (user) {
      autoLoadTrackedПрофиducts()
      loadHistory()
      loadПрофиfile()
    } else {
      setHistoryItems([])
      setPlan("free")
      setUsage({ ai_requests: 0 })
    }
  }, [user])

  const numbers = useMemo(() => {
    const price = cleanNumber(form.price)
    const cost = cleanNumber(form.cost)
    const logistics = cleanNumber(form.logistics)
    const extra = cleanNumber(form.extra)
    const commission = price * COMMISSION[platform]
    const profit = price - cost - logistics - extra - commission

    return {
      price,
      cost,
      logistics,
      extra,
      commission,
      profit,
      margin: price > 0 ? (profit / price) * 100 : 0,
      roi: cost > 0 ? (profit / cost) * 100 : 0,
      payout: price - commission - logistics
    }
  }, [form, platform])

  const advice = useMemo(() => {
    if (numbers.price <= 0) return "Введите цену продажи, чтобы получить рекомендацию."
    if (numbers.profit <= 0) return "Товар уходит в минус. Попробуйте повысить цену, снизить закупку или пересчитать логистику."
    if (numbers.margin < 20) return "Маржа низкая. Проверьте комиссию, логистику и возможность поднять цену на 5–10%."
    if (numbers.margin < 40) return "Маржа хорошая. Товар можно тестировать, но стоит следить за рекламными расходами."
    return "Отличная маржа. Товар выглядит перспективным для масштабирования."
  }, [numbers])

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }))
    setSaved(false)
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setMobileMenuOpen(false)
  }

  const FREE_AI_LIMIT = 10

  async function loadПрофиfile() {
    if (!user || !supabase) return

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan")
      .eq("user_id", user.id)
      .maybeSingle()

    if (profile?.plan) {
      setPlan(profile.plan)
    } else {
      await supabase.from("profiles").insert({
        user_id: user.id,
        plan: "free"
      })
      setPlan("free")
    }

    const monthKey = getMonthKey()

    const { data: usageRow } = await supabase
      .from("usage_limits")
      .select("ai_requests")
      .eq("user_id", user.id)
      .eq("month_key", monthKey)
      .maybeSingle()

    setUsage({ ai_requests: usageRow?.ai_requests || 0 })
  }



  function getPlanPrice(selectedPlan) {
    const monthlyPrices = {
      free: 0,
      starter: 490,
      pro: 1490,
      team: 4990
    }

    const monthly = monthlyPrices[selectedPlan] || 0

    if (billingPeriod === "yearly") {
      return Math.round(monthly * 12 * 0.8)
    }

    return monthly
  }

  function getPlanPriceLabel(selectedPlan) {
    const price = getPlanPrice(selectedPlan)

    if (price === 0) return "0 ₽"

    return `${price.toLocaleString("ru-RU")} ₽`
  }

  function getPlanPeriodLabel() {
    return billingPeriod === "yearly" ? "/ год" : "/ мес"
  }

  async function choosePlan(selectedPlan = "pro") {
    if (!user || !supabase) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы выбрать тариф.")
      return
    }

    try {
      setLimitMessage("")

      const planPrices = {
        starter: "490",
        pro: "1490",
        team: "4990"
      }

      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          email: user.email,
          plan: selectedPlan,
          billing_period: billingPeriod,
          amount: String(selectedAmount),
          amount: planPrices[selectedPlan] || "1490"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Не удалось создать платеж")
      }

      if (data.confirmation_url) {
        window.location.href = data.confirmation_url
        return
      }

      setLimitMessage("Платёж создан, но ЮKassa не вернула ссылку оплаты.")
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function canUseAi() {
    setLimitMessage("")

    if (!user || !supabase) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы использовать AI функции.")
      return false
    }

    if (plan === "pro") {
      return true
    }

    if ((usage.ai_requests || 0) >= FREE_AI_LIMIT) {
      setLimitMessage("Лимит Free исчерпан. Перейдите на Профи, чтобы продолжить использовать AI.")
      return false
    }

    return true
  }

  async function spendCredit() {
    setCredits((prev) => Math.max(0, prev - 1))

    if (!user || !supabase) return

    const monthKey = getMonthKey()
    const nextUsage = (usage.ai_requests || 0) + 1

    setUsage({ ai_requests: nextUsage })

    await supabase
      .from("usage_limits")
      .upsert({
        user_id: user.id,
        month_key: monthKey,
        ai_requests: nextUsage
      }, {
        onConflict: "user_id,month_key"
      })
  }

  async function activateПрофиDemo() {
    if (!user || !supabase) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы оплатить Профи.")
      return
    }

    try {
      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          email: user.email,
          plan: "pro"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Не удалось создать платеж")
      }

      window.location.href = data.confirmation_url
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function signInWithEmail() {
    if (!supabase) {
      setAuthMessage("Supabase не настроен. Добавьте переменные окружения.")
      return
    }

    const redirectTo = typeof window !== "undefined" ? window.location.origin : undefined

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo }
    })

    if (error) setAuthMessage(error.message)
    else setAuthMessage("Письмо со ссылкой для входа отправлено на email.")
  }

  async function signOut() {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
  }

  async function generateDescription() {
    if (!(await canUseAi())) return

    const p = generator.product.trim() || "товар"
    const adv = generator.advantages.trim() || "качество, удобство и стиль"
    setGeneratedDescription("AI генерирует описание...")

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "description", product: p, advantages: adv, tone: generator.tone, platform })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || "Ошибка генерации")

      setGeneratedDescription(data.text)
      await spendCredit()
      await saveGeneration("description", p, data.text)
    } catch (error) {
      setGeneratedDescription(`Не удалось получить ответ от AI.\n\nОшибка: ${error.message}`)
    }
  }

  async function generateTitle() {
    if (!(await canUseAi())) return

    const p = generator.product.trim() || "Товар"
    const adv = generator.advantages.trim() || "качество, удобство и стиль"
    setGeneratedTitle("AI генерирует заголовок...")

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "title", product: p, advantages: adv, tone: generator.tone, platform })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || "Ошибка генерации")

      setGeneratedTitle(data.text)
      await spendCredit()
      await saveGeneration("title", p, data.text)
    } catch (error) {
      setGeneratedTitle(`Не удалось получить ответ от AI.\n\nОшибка: ${error.message}`)
    }
  }

  async function analyzeCard() {
    if (!(await canUseAi())) return

    setAnalysisLoading(true)
    setAnalysisResult({
      seo: 0,
      conversion: 0,
      readability: 0,
      analysis: "AI анализирует карточку...",
      keywords: "",
      mistakes: ""
    })

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: analysisTitle, description: analysisDescription, features: analysisFeatures, platform })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || "Ошибка анализа")

      setAnalysisResult(data)
      await spendCredit()
      await saveCardAnalysis(data)
    } catch (error) {
      setAnalysisResult({
        seo: 0,
        conversion: 0,
        readability: 0,
        analysis: `Не удалось выполнить анализ.\n\nОшибка: ${error.message}`,
        keywords: "",
        mistakes: ""
      })
    } finally {
      setAnalysisLoading(false)
    }
  }

  async function improveCard() {
    if (!(await canUseAi())) return

    setImproveLoading(true)

    try {
      const response = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: analysisTitle, description: analysisDescription, features: analysisFeatures, platform })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || "Ошибка улучшения")

      setAnalysisTitle(data.title || analysisTitle)
      setAnalysisDescription(data.description || analysisDescription)
      setAnalysisFeatures(data.features || analysisFeatures)
      await spendCredit()
    } catch (error) {
      alert(error.message)
    } finally {
      setImproveLoading(false)
    }
  }

  async function analyzeCompetitor() {
    if (!(await canUseAi())) return

    setCompetitorLoading(true)
    setCompetitorResult({
      seo: 0,
      conversion: 0,
      analysis: "AI анализирует конкурента...",
      improve: "",
      keywords: ""
    })

    try {
      const response = await fetch("/api/competitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: competitorUrl, platform })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || "Ошибка анализа конкурента")

      setCompetitorResult(data)
      await spendCredit()
      await saveCompetitorAnalysis(data)
    } catch (error) {
      setCompetitorResult({
        seo: 0,
        conversion: 0,
        analysis: error.message,
        improve: "",
        keywords: ""
      })
    } finally {
      setCompetitorLoading(false)
    }
  }

  async function copyText(text, key) {
    if (!text) return
    await navigator.clipboard.writeText(text)
    
      
    toast.success("Скопировано")
    setCopied(key)
    setTimeout(() => setCopied(""), 1400)
  }

  async function saveCalculation() {
    if (!user || !supabase) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы сохранять расчёты.")
      return
    }

    const { error } = await supabase.from("calculations").insert({
      user_id: user.id,
      platform,
      input: form,
      result: numbers,
      advice
    })

    if (error) {
      alert(error.message)
      return
    }

    setSaved(true)
    await loadHistory()
  }

  async function saveGeneration(type, product, output) {
    if (!user || !supabase) return

    await supabase.from("generations").insert({
      user_id: user.id,
      type,
      product,
      input: generator,
      output
    })

    await loadHistory()
  }

  async function saveCardAnalysis(result) {
    if (!user || !supabase) return

    await supabase.from("card_analyses").insert({
      user_id: user.id,
      platform,
      title: analysisTitle,
      description: analysisDescription,
      features: analysisFeatures,
      result
    })

    await loadHistory()
  }

  async function saveCompetitorAnalysis(result) {
    if (!user || !supabase) return

    await supabase.from("competitor_analyses").insert({
      user_id: user.id,
      platform,
      url: competitorUrl,
      result
    })

    await loadHistory()
  }

  async function loadHistory() {
    if (!user || !supabase) return

    setHistoryLoading(true)

    const [calculationsRes, generationsRes, analysesRes, competitorRes] = await Promise.all([
      supabase.from("calculations").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
      supabase.from("generations").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
      supabase.from("card_analyses").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
      supabase.from("competitor_analyses").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5)
    ])

    const calculations = (calculationsRes.data || []).map((item) => ({
      id: `calc-${item.id}`,
      kind: "Расчёт",
      title: `${item.platform === "ozon" ? "Ozon" : "Wildberries"} · ${formatMoney(item.result?.profit || 0)} ₽`,
      text: item.advice || "Расчёт прибыли",
      date: item.created_at
    }))

    const generations = (generationsRes.data || []).map((item) => ({
      id: `gen-${item.id}`,
      kind: item.type === "title" ? "Заголовок" : "Описание",
      title: item.product || "Генерация",
      text: item.output || "",
      date: item.created_at
    }))

    const analyses = (analysesRes.data || []).map((item) => ({
      id: `analysis-${item.id}`,
      kind: "AI Анализ",
      title: item.title || "Анализ карточки",
      text: item.result?.analysis || "AI анализ карточки",
      date: item.created_at
    }))

    const competitors = (competitorRes.data || []).map((item) => ({
      id: `competitor-${item.id}`,
      kind: "Конкурент",
      title: item.url || "Анализ конкурента",
      text: item.result?.analysis || "AI анализ конкурента",
      date: item.created_at
    }))

    setHistoryItems([...calculations, ...generations, ...analyses, ...competitors].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10))
    setHistoryLoading(false)
  }

  function clearCalculation() {
    setForm({ price: "", cost: "", logistics: "", extra: "" })
    setSaved(false)
  }


  useEffect(() => {
    if (limitMessage) {
      toast.error(limitMessage)
    }
  }, [limitMessage])


  const anyUxLoading = alertsLoading || automationLoading || competitorsLoading || marketplaceParseLoading || autopilotLoading || infographicSlidesLoading || backgroundRemoving || infographicImageLoading || infographicLoading || analysisLoading || competitorLoading || parserLoading || photoLoading || trackingLoading
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <MobileTopBar dark={dark} credits={credits} user={user} plan={plan} usage={usage} limit={FREE_AI_LIMIT} onMenu={() => setMobileMenuOpen(true)} onTheme={() => setDark(!dark)} onCredits={() => setCredits(50)} onAuth={() => setAuthOpen(true)} />

        {authOpen && <AuthModal email={email} setEmail={setEmail} message={authMessage} onClose={() => setAuthOpen(false)} onEmail={signInWithEmail} />}

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button aria-label="Закрыть меню" onClick={() => setMobileMenuOpen(false)} className="absolute inset-0 bg-slate-950/50" />
            <div className="absolute left-0 top-0 h-full w-[86vw] max-w-[330px] bg-white dark:bg-slate-900 shadow-2xl">
              <Sidebar mobile onClose={() => setMobileMenuOpen(false)} scrollTo={scrollTo} user={user} plan={plan} onActivateПрофи={activateПрофиDemo} onAuth={() => setAuthOpen(true)} onSignOut={signOut} />
            </div>
          </div>
        )}

        <aside className="hidden lg:block fixed left-0 top-0 h-screen w-[300px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-white/10">
          <Sidebar scrollTo={scrollTo} user={user} plan={plan} onActivateПрофи={activateПрофиDemo} onAuth={() => setAuthOpen(true)} onSignOut={signOut} />
        </aside>

        {anyUxLoading && (
        <div className="fixed right-6 bottom-6 z-50 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 px-4 py-3 shadow-xl flex items-center gap-3 font-black text-slate-700 dark:text-slate-200">
          <span className="h-4 w-4 rounded-full border-2 border-violet-300 border-t-violet-700 animate-spin" />
          Обрабатываем запрос...
        </div>
      )}

      <main id="home" className="dashboard-page"><div className="dashboard-inner">
          <DesktopTopBar dark={dark} credits={credits} user={user} plan={plan} usage={usage} limit={FREE_AI_LIMIT} onTheme={() => setDark(!dark)} onCredits={() => setCredits(50)} onAuth={() => setAuthOpen(true)} onSignOut={signOut} />

          <section className="mb-7 sm:mb-8 pt-3 lg:pt-0">
            <h1 className="text-[30px] sm:text-4xl xl:text-[42px] leading-[1.08] font-black tracking-tight mb-3 text-slate-950 dark:text-white">
              Добро пожаловать в MarketHelper 👋
            </h1>
            <p className="text-base sm:text-lg leading-7 sm:leading-8 text-slate-600 dark:text-slate-300 max-w-3xl">
              AI-инструменты для продавцов: расчёт прибыли, генерация карточек, AI-анализ и анализ конкурентов WB/Ozon.
            </p>

            {limitMessage && (
              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-400/20 p-4 text-amber-800 dark:text-amber-200 leading-6">
                {limitMessage}
                <button onClick={activateПрофиDemo} className="ml-3 font-black underline">Оплатить Профи</button>
              </div>
            )}
          </section>

          <section className="mb-7 sm:mb-8">
            <SectionTitle>Быстрые действия</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4 sm:gap-5">
              <ActionCard icon={Calculator} title="Рассчитать прибыль" text="Узнайте итоговую прибыль с учётом комиссии и логистики." color="from-violet-500 to-indigo-500" onClick={() => scrollTo("calculator")} />
              <ActionCard icon={FileText} title="Сгенерировать описание" text="Создайте понятное описание товара для карточки." color="from-emerald-400 to-teal-500" onClick={() => scrollTo("generator")} />
              <ActionCard icon={SearchCheck} title="AI анализ карточки" text="Проверьте SEO, читаемость и конверсию карточки." color="from-amber-400 to-orange-500" onClick={() => scrollTo("analysis")} />
              <ActionCard icon={Link} title="Анализ конкурента" text="Вставьте ссылку WB/Ozon и получите разбор." color="from-sky-400 to-blue-500" onClick={() => scrollTo("competitor")} />
            </div>
          </section>

          <section className="tools-two-col mb-7 sm:mb-8">
            <div id="calculator" className="card scroll-mt-24 lg:scroll-mt-8">
              <div className="flex items-center gap-2 mb-5 sm:mb-6">
                <h2 className="card-title">Калькулятор прибыли</h2>
                <HelpCircle size={17} className="text-slate-400" />
              </div>

              <div className="space-y-5">
                <div>
                  <label className="label">Платформа</label>
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3">
                    <PlatformButton active={platform === "wb"} onClick={() => setPlatform("wb")} code="WB" label="Wildberries" />
                    <PlatformButton active={platform === "ozon"} onClick={() => setPlatform("ozon")} code="OZ" label="Ozon" blue />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Цена продажи" value={form.price} onChange={(v) => updateField("price", v)} />
                  <Field label="Себестоимость товара" value={form.cost} onChange={(v) => updateField("cost", v)} />
                  <Field label="Логистика до склада" value={form.logistics} onChange={(v) => updateField("logistics", v)} />
                  <Field label="Доп. расходы" value={form.extra} onChange={(v) => updateField("extra", v)} />
                </div>

                <div className="grid grid-cols-[1fr_auto] gap-3">
                  <button onClick={() => scrollTo("results")} className="btn-primary min-h-[52px]">
                    Рассчитать прибыль
                    <Sparkles size={18} />
                  </button>
                  <button onClick={clearCalculation} className="secondary-icon-btn">
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="text-xs leading-5 text-slate-500 dark:text-slate-400 flex items-start justify-center gap-2 pt-1">
                  <span>Для сохранения истории нужно войти в аккаунт.</span>
                </div>
              </div>
            </div>

            <div id="results" className="card scroll-mt-24 lg:scroll-mt-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-6">
                <h2 className="card-title">Результаты расчёта</h2>
                <button onClick={saveCalculation} className="btn-soft w-full sm:w-auto justify-center">
                  {saved ? <Check size={17} /> : <Save size={17} />}
                  {saved ? "Сохранено" : "Сохранить расчёт"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <Metric title="Чистая прибыль" value={`${formatMoney(numbers.profit)} ₽`} badge={numbers.profit > 0 ? "прибыль" : "убыток"} />
                <Metric title="Маржа" value={`${numbers.margin.toFixed(1)}%`} badge={numbers.margin >= 25 ? "хорошая" : "низкая"} />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-5">
                <MiniStat title={`Комиссия ${platform === "wb" ? "WB" : "Ozon"}`} value={`${formatMoney(numbers.commission)} ₽`} />
                <MiniStat title="Логистика" value={`${formatMoney(numbers.logistics)} ₽`} />
                <MiniStat title="К перечислению" value={`${formatMoney(numbers.payout)} ₽`} />
                <MiniStat title="ROI" value={`${numbers.roi.toFixed(0)}%`} />
              </div>

              <div className="rounded-2xl border border-amber-200 dark:border-amber-400/20 bg-amber-50 dark:bg-amber-500/10 p-4 sm:p-5">
                <div className="text-amber-700 dark:text-amber-300 font-bold flex items-center gap-2 mb-3">
                  <Star size={18} fill="currentColor" />
                  AI-рекомендация
                </div>
                <div className="text-slate-700 dark:text-slate-200 leading-7">{advice}</div>
              </div>
            </div>
          </section>

          <section id="generator" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <h2 className="card-title mb-5">AI-генератор карточки товара</h2>
              <div className="space-y-5">
                <TextInput label="Название товара" value={generator.product} onChange={(v) => setGenerator({ ...generator, product: v })} />
                <TextArea label="Преимущества" value={generator.advantages} onChange={(v) => setGenerator({ ...generator, advantages: v })} />
                <div>
                  <label className="label">Стиль текста</label>
                  <select value={generator.tone} onChange={(e) => setGenerator({ ...generator, tone: e.target.value })} className="input">
                    <option value="selling">Продающий</option>
                    <option value="premium">Премиальный</option>
                    <option value="simple">Простой</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={generateDescription} className="btn-primary min-h-[52px]">
                    Описание
                    <WandSparkles size={18} />
                  </button>
                  <button onClick={generateTitle} className="btn-outline min-h-[52px]">
                    Заголовок
                    <Zap size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="card-title mb-5">Результат генерации</h2>
              <div className="space-y-4">
                <OutputBlock title="Описание" text={generatedDescription || "Нажмите “Описание”, чтобы сгенерировать текст."} onCopy={() => copyText(generatedDescription, "description")} copied={copied === "description"} disabled={!generatedDescription} />
                <OutputBlock title="Заголовок" text={generatedTitle || "Нажмите “Заголовок”, чтобы сгенерировать название."} onCopy={() => copyText(generatedTitle, "title")} copied={copied === "title"} disabled={!generatedTitle} />
              </div>
            </div>
          </section>

          <section id="analysis" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <SearchCheck size={22} className="text-violet-600" />
                <h2 className="card-title">AI Анализ карточки товара</h2>
              </div>

              <div className="space-y-5">
                <TextInput label="Название товара" value={analysisTitle} onChange={setAnalysisTitle} />
                <TextArea label="Описание товара" value={analysisDescription} onChange={setAnalysisDescription} minHeight="min-h-[170px]" />
                <TextArea label="Характеристики" value={analysisFeatures} onChange={setAnalysisFeatures} minHeight="min-h-[110px]" />

                <button onClick={analyzeCard} disabled={analysisLoading} className="btn-primary min-h-[54px] w-full disabled:opacity-60">
                  {analysisLoading ? "AI анализирует..." : "Анализировать карточку"}
                  <SearchCheck size={18} />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={generateInfographicSlides}
                    disabled={infographicSlidesLoading || !infographicFile}
                    className="btn-primary min-h-[54px] w-full disabled:opacity-60"
                  >
                    {infographicSlidesLoading ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Генерируем слайды...
                      </span>
                    ) : (
                      <>
                        Создать 5 PNG-слайдов
                        <WandSparkles size={18} />
                      </>
                    )}
                  </button>

                  <button
                    onClick={removeProductBackground}
                    disabled={backgroundRemoving || !infographicFile}
                    className="btn-outline min-h-[54px] w-full disabled:opacity-60"
                  >
                    {backgroundRemoving ? "Удаляем фон..." : "Подготовить товар без фона"}
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Gauge size={22} className="text-violet-600" />
                <h2 className="card-title">Результат анализа</h2>
              </div>

              {!analysisResult ? (
                <EmptyState text="AI оценит SEO, читаемость, конверсионность, найдёт слабые места и предложит ключевые слова." />
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <ScoreCard title="SEO" value={analysisResult.seo} />
                    <ScoreCard title="Conversion" value={analysisResult.conversion} />
                    <ScoreCard title="Readability" value={analysisResult.readability} />
                  </div>
                  <OutputBlock title="Подробный анализ" text={analysisResult.analysis || "Нет анализа"} disabled={false} copied={copied === "analysis"} onCopy={() => copyText(analysisResult.analysis, "analysis")} />
                  <OutputBlock title="SEO ключи" text={analysisResult.keywords || "Нет ключевых слов"} disabled={false} copied={copied === "keywords"} onCopy={() => copyText(analysisResult.keywords, "keywords")} />
                  {analysisResult.mistakes && <OutputBlock title="Что исправить" text={analysisResult.mistakes} disabled={false} copied={copied === "mistakes"} onCopy={() => copyText(analysisResult.mistakes, "mistakes")} />}
                  <button onClick={improveCard} disabled={improveLoading} className="btn-outline w-full min-h-[52px] disabled:opacity-60">
                    {improveLoading ? "AI улучшает карточку..." : "Улучшить карточку автоматически"}
                    <WandSparkles size={18} />
                  </button>
                </div>
              )}
            </div>
          </section>

          <section id="competitor" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Link size={22} className="text-violet-600" />
                <h2 className="card-title">AI Анализ конкурентов WB/Ozon</h2>
              </div>

              <div className="space-y-5">
                <TextInput label="Ссылка на карточку конкурента" value={competitorUrl} onChange={setCompetitorUrl} placeholder="https://www.wildberries.ru/..." />
                <button onClick={analyzeCompetitor} disabled={competitorLoading} className="btn-primary min-h-[54px] w-full disabled:opacity-60">
                  {competitorLoading ? "AI анализирует..." : "Анализировать конкурента"}
                  <SearchCheck size={18} />
                </button>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  На старте AI анализирует ссылку как источник контекста. Позже можно добавить парсинг карточки через отдельный backend.
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Gauge size={22} className="text-violet-600" />
                <h2 className="card-title">Результат анализа конкурента</h2>
              </div>

              {!competitorResult ? (
                <EmptyState text="AI найдёт слабые места конкурента, предложит SEO ключи и подскажет, как обогнать карточку." />
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ScoreCard title="SEO" value={competitorResult.seo} />
                    <ScoreCard title="Conversion" value={competitorResult.conversion} />
                  </div>
                  <OutputBlock title="AI Анализ конкурента" text={competitorResult.analysis || "Нет анализа"} disabled={false} copied={copied === "competitor"} onCopy={() => copyText(competitorResult.analysis, "competitor")} />
                  <OutputBlock title="Как обогнать конкурента" text={competitorResult.improve || "Нет рекомендаций"} disabled={false} copied={copied === "competitorImprove"} onCopy={() => copyText(competitorResult.improve, "competitorImprove")} />
                  <OutputBlock title="SEO ключи" text={competitorResult.keywords || "Нет ключевых слов"} disabled={false} copied={copied === "competitorKeywords"} onCopy={() => copyText(competitorResult.keywords, "competitorKeywords")} />
                </div>
              )}
            </div>
          </section>

          
          <section id="pro" className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-5 sm:gap-6 mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2">
                  <Gem size={22} className="text-violet-600" />
                  <h2 className="card-title">Подписка и лимиты</h2>
                </div>

                <button onClick={() => choosePlan(plan === "free" ? "pro" : plan)} className="btn-soft-white">
                  Управление подпиской
                </button>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 mb-5">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <MiniStat title="Текущий тариф" value={plan === "pro" ? "Профи" : plan === "starter" ? "Базовый" : plan === "team" ? "Команда" : "Бесплатно"} />
                  <MiniStat title="Статус" value={plan === "free" ? "Demo" : "Активен"} />
                  <MiniStat title="Следующее списание" value={plan === "free" ? "—" : "12 июня"} />
                  <MiniStat title="ИИ-запросов" value={plan === "pro" ? `${usage.ai_requests || 0} / 500` : plan === "starter" ? `${usage.ai_requests || 0} / 100` : plan === "team" ? `${usage.ai_requests || 0} / 2000` : `${usage.ai_requests || 0} / ${FREE_AI_LIMIT}`} />
                </div>

                <div className="mt-5 rounded-2xl border border-violet-100 bg-violet-50 dark:bg-violet-500/10 dark:border-violet-400/20 p-4 text-slate-700 dark:text-slate-200 font-bold leading-7">
                  Платные тарифы открывают больше ИИ-запросов, анализ карточек, отслеживание товаров и приоритетные инструменты.
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                <h3 className="text-xl font-black">Выберите тарифный план</h3>

                <div className="inline-flex rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-1">
                  <button
                    type="button"
                    onClick={() => setBillingPeriod("monthly")}
                    className={`rounded-xl px-4 py-2 text-sm font-black transition ${billingPeriod === "monthly" ? "bg-violet-600 text-white" : "text-slate-500 dark:text-slate-300"}`}
                  >
                    Оплата за месяц
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingPeriod("yearly")}
                    className={`rounded-xl px-4 py-2 text-sm font-black transition ${billingPeriod === "yearly" ? "bg-violet-600 text-white" : "text-slate-500 dark:text-slate-300"}`}
                  >
                    Оплата за год <span className={billingPeriod === "yearly" ? "text-emerald-200" : "text-emerald-600"}>−20%</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4">
                <DashboardPlanCard
                  name="Бесплатно"
                  price={getPlanPriceLabel("free")}
                  period={getPlanPeriodLabel()}
                  desc="Для старта"
                  active={plan === "free"}
                  features={[
                    "10 ИИ-запросов / мес",
                    "Базовые инструменты",
                    "История: 3 дня",
                    "Без отслеживания товаров"
                  ]}
                  onClick={() => choosePlan("free")}
                />

                <DashboardPlanCard
                  name="Базовый"
                  price={getPlanPriceLabel("starter")}
                  period={getPlanPeriodLabel()}
                  desc="Для начинающих продавцов"
                  active={plan === "starter"}
                  features={[
                    "100 ИИ-запросов / мес",
                    "Анализ карточек с фото",
                    "История: 30 дней",
                    "Телеграм-бот"
                  ]}
                  onClick={() => choosePlan("starter")}
                />

                <DashboardPlanCard
                  name="Профи"
                  price={getPlanPriceLabel("pro")}
                  period={getPlanPeriodLabel()}
                  desc="Для активных продавцов"
                  popular
                  active={plan === "pro"}
                  features={[
                    "500 ИИ-запросов / мес",
                    "Анализ конкурентов",
                    "Отслеживание товаров",
                    "Приоритетные инструменты"
                  ]}
                  onClick={() => choosePlan("pro")}
                />

                <DashboardPlanCard
                  name="Команда"
                  price={getPlanPriceLabel("team")}
                  period={getPlanPeriodLabel()}
                  desc="Для команд и агентств"
                  active={plan === "team"}
                  features={[
                    "2000 ИИ-запросов / мес",
                    "Командная работа",
                    "Повышенные лимиты",
                    "Доступ к API"
                  ]}
                  onClick={() => choosePlan("team")}
                />
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4 text-slate-600 dark:text-slate-300 font-bold leading-7">
                Вы можете изменить или отменить тариф в любой момент.
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-[28px] bg-gradient-to-br from-violet-600 to-indigo-600 text-white p-6 shadow-xl shadow-violet-200 dark:shadow-none">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div>
                    <div className="text-violet-100 font-bold mb-1">Ваш тариф</div>
                    <div className="text-3xl font-black">
                      {plan === "pro" ? "Профи" : plan === "starter" ? "Базовый" : plan === "team" ? "Команда" : "Бесплатно"}
                    </div>
                  </div>

                  <div className="rounded-full bg-white/15 px-3 py-1 text-xs font-black">
                    {plan === "free" ? "Demo" : "Активен"}
                  </div>
                </div>

                <div className="text-4xl font-black mb-2">
                  {getPlanPriceLabel(plan)}
                  {plan !== "free" && <span className="text-base text-violet-200"> {getPlanPeriodLabel()}</span>}
                </div>

                <div className="text-violet-100 font-bold mb-6">
                  {plan === "free" ? "Бесплатный доступ" : "Следующее списание: 12 июня"}
                </div>

                <button onClick={() => choosePlan(plan === "free" ? "pro" : plan)} className="w-full rounded-2xl bg-white text-violet-700 px-5 py-3 font-black">
                  {plan === "free" ? "Выбрать тариф" : "Управление подпиской"}
                </button>
              </div>

              <div className="card">
                <h3 className="text-xl font-black mb-5">Лимиты текущего тарифа</h3>

                <UsageLine title="ИИ-запросы" value={usage.ai_requests || 0} max={plan === "team" ? 2000 : plan === "pro" ? 500 : plan === "starter" ? 100 : FREE_AI_LIMIT} />
                <UsageLine title="Анализ конкурентов" value={plan === "free" ? 0 : 2} max={plan === "team" ? 200 : plan === "pro" ? 50 : plan === "starter" ? 5 : 0} />
                <UsageLine title="Отслеживание товаров" value={0} max={plan === "team" ? 1000 : plan === "pro" ? 100 : plan === "starter" ? 10 : 0} />

                <button onClick={() => scrollTo("history")} className="mt-5 w-full rounded-2xl border border-violet-200 text-violet-700 dark:text-violet-300 px-5 py-3 font-black hover:bg-violet-50 dark:hover:bg-white/5 transition">
                  Посмотреть историю
                </button>
              </div>
            </div>
          </section>
          
          
          
          
          <section id="ai-usage" className="mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <Gauge size={22} className="text-violet-600" />
                  <h2 className="card-title">AI Usage & Limits</h2>
                </div>

                <button onClick={loadUsageStatus} className="btn-soft-white">
                  Обновить
                </button>
              </div>

              {usageLoading ? (
                <SkeletonCard lines={5} />
              ) : !usageStatus ? (
                <EmptyStateBox
                  title="Лимиты пока не загружены"
                  text="Войдите в аккаунт, чтобы увидеть usage по тарифу."
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                  <UsageLimitCard title="Text AI" used={usageStatus.usage?.TEXT_AI || 0} limit={usageStatus.limits?.TEXT_AI || 0} />
                  <UsageLimitCard title="Image AI" used={usageStatus.usage?.IMAGE_AI || 0} limit={usageStatus.limits?.IMAGE_AI || 0} />
                  <UsageLimitCard title="Autopilot" used={usageStatus.usage?.AUTOPILOT || 0} limit={usageStatus.limits?.AUTOPILOT || 0} />
                  <UsageLimitCard title="Seller Score" used={usageStatus.usage?.SELLER_SCORE || 0} limit={usageStatus.limits?.SELLER_SCORE || 0} />
                </div>
              )}
            </div>
          </section>


<section id="projects" className="mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <FolderOpen size={22} className="text-violet-600" />
                  <h2 className="card-title">Projects Workspace</h2>
                </div>

                <button onClick={loadProjects} className="btn-soft-white">
                  Обновить
                </button>
              </div>

              {projectsLoading ? (
                <SkeletonCard lines={6} />
              ) : projects.length === 0 ? (
                <EmptyStateBox
                  title="У вас пока нет проектов"
                  text="Запустите AI Autopilot и сохраните результат как проект."
                />
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-5">
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div
                        key={project.id}
                        className={`rounded-3xl border p-4 transition cursor-pointer ${
                          selectedProject?.id === project.id
                            ? "border-violet-400 bg-violet-50 dark:bg-violet-500/10"
                            : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5"
                        }`}
                        onClick={() => openProject(project)}
                      >
                        <div className="flex gap-4">
                          <div className="h-20 w-20 rounded-2xl bg-slate-100 dark:bg-white/10 overflow-hidden shrink-0">
                            {project.preview_image ? (
                              <img src={project.preview_image} alt={project.title} className="h-full w-full object-cover" />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-violet-600">
                                <FolderOpen size={26} />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="font-black truncate mb-1">{project.title}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                              {project.platform === "ozon" ? "Ozon" : "Wildberries"} · {new Date(project.created_at).toLocaleDateString("ru-RU")}
                            </div>

                            <div className="flex items-center gap-2">
                              <div className="rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 px-3 py-1 text-xs font-black">
                                Score: {project.seller_score || "—"}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <button onClick={(e) => { e.stopPropagation(); openProject(project) }} className="btn-outline flex-1">
                            <Eye size={16} />
                            Открыть
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); downloadProjectZip(project) }} className="btn-outline flex-1">
                            <Archive size={16} />
                            ZIP
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); deleteProject(project.id) }} className="btn-outline">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-5">
                    {!selectedProject ? (
                      <EmptyStateBox
                        title="Выберите проект"
                        text="Откройте проект из списка, чтобы посмотреть SEO, инфографику, слайды и рекомендации."
                      />
                    ) : (
                      <div className="space-y-5">
                        <div>
                          <div className="text-sm font-black uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300 mb-2">
                            Project
                          </div>
                          <h3 className="text-2xl font-black">{selectedProject.title}</h3>
                        </div>

                        {selectedProject.result?.infographic_image && (
                          <img
                            src={selectedProject.result.infographic_image}
                            alt="Инфографика проекта"
                            className="w-full rounded-3xl border border-slate-200 dark:border-white/10"
                          />
                        )}

                        {Array.isArray(selectedProject.result?.slides) && selectedProject.result.slides.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {selectedProject.result.slides.slice(0, 4).map((slide, index) => (
                              <img key={index} src={slide} alt={`Слайд ${index + 1}`} className="w-full rounded-2xl border border-slate-200 dark:border-white/10" />
                            ))}
                          </div>
                        )}

                        <OutputBlock
                          title="SEO title"
                          text={selectedProject.result?.title}
                          disabled={false}
                          copied={copied === "projectTitle"}
                          onCopy={() => copyText(selectedProject.result?.title || "", "projectTitle")}
                        />

                        <OutputBlock
                          title="Описание"
                          text={selectedProject.result?.description}
                          disabled={false}
                          copied={copied === "projectDescription"}
                          onCopy={() => copyText(selectedProject.result?.description || "", "projectDescription")}
                        />

                        <OutputBlock
                          title="Рекомендации"
                          text={selectedProject.result?.recommendations}
                          disabled={false}
                          copied={copied === "projectRecommendations"}
                          onCopy={() => copyText(selectedProject.result?.recommendations || "", "projectRecommendations")}
                        />

                        <button onClick={() => downloadProjectZip(selectedProject)} className="btn-primary w-full">
                          <Download size={18} />
                          Скачать проект ZIP
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>



          
          
          <section id="alerts" className="mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <Megaphone size={22} className="text-violet-600" />
                  <h2 className="card-title">AI Alerts Center</h2>
                  {alertsUnread > 0 && (
                    <span className="rounded-full bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300 px-3 py-1 text-xs font-black">
                      {alertsUnread} новых
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button onClick={runMonitoringNow} disabled={automationLoading} className="btn-primary disabled:opacity-60">
                    {automationLoading ? "Проверяем..." : "Проверить сейчас"}
                  </button>
                  <button onClick={markAllAlertsRead} className="btn-outline">
                    <CheckCheck size={16} />
                    Прочитано
                  </button>
                  <button onClick={clearAlerts} className="btn-outline">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <OnboardingHint
                  title="AI monitoring работает за вас"
                  text="Система отслеживает конкурентов, замечает изменения и создаёт AI-рекомендации: что произошло и что делать продавцу."
                />
              </div>

              {alertsLoading ? (
                <SkeletonCard lines={7} />
              ) : alerts.length === 0 ? (
                <EmptyStateBox
                  title="Уведомлений пока нет"
                  text="Добавьте конкурентов и запустите проверку, чтобы получить AI alerts."
                />
              ) : (
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`rounded-3xl border p-4 transition ${
                        alert.is_read
                          ? "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5"
                          : "border-violet-300 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${
                          alert.severity === "critical"
                            ? "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300"
                            : alert.severity === "warning"
                              ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                              : "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                        }`}>
                          <CircleAlert size={22} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <div className="font-black">{alert.title}</div>
                            <span className="rounded-full bg-slate-100 dark:bg-white/10 px-2 py-1 text-xs font-black text-slate-500 dark:text-slate-300">
                              {alert.type}
                            </span>
                          </div>

                          <div className="text-slate-600 dark:text-slate-300 leading-7 font-medium">
                            {alert.message}
                          </div>

                          <div className="text-sm text-slate-500 dark:text-slate-400 mt-3">
                            {new Date(alert.created_at).toLocaleString("ru-RU")}
                          </div>
                        </div>

                        {!alert.is_read && (
                          <button onClick={() => markAlertRead(alert.id)} className="btn-outline shrink-0">
                            OK
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>


<section id="competitor-monitor" className="mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <Radar size={22} className="text-violet-600" />
                  <h2 className="card-title">AI Competitor Monitor</h2>
                </div>

                <button onClick={loadCompetitors} className="btn-soft-white">
                  Обновить
                </button>
              </div>

              <div className="mb-5">
                <OnboardingHint
                  title="Мониторинг конкурентов"
                  text="Добавьте карточку WB/Ozon, чтобы отслеживать цену, рейтинг, отзывы, название, фото и получать AI summary изменений."
                />
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-5">
                <div>
                  <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-5 mb-5">
                    <label className="label">Ссылка на конкурента</label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        value={competitorMonitorUrl}
                        onChange={(e) => setCompetitorMonitorUrl(e.target.value)}
                        placeholder="https://www.wildberries.ru/catalog/..."
                        className="input flex-1"
                      />
                      <button
                        onClick={addCompetitor}
                        disabled={competitorActionLoading === "add"}
                        className="btn-primary min-h-[52px] disabled:opacity-60"
                      >
                        {competitorActionLoading === "add" ? "Добавляем..." : "Добавить"}
                      </button>
                    </div>
                  </div>

                  {competitorsLoading ? (
                    <SkeletonCard lines={6} />
                  ) : competitors.length === 0 ? (
                    <EmptyStateBox
                      title="Конкуренты ещё не добавлены"
                      text="Добавьте ссылку на карточку конкурента для отслеживания."
                    />
                  ) : (
                    <div className="space-y-4">
                      {competitors.map((competitor) => (
                        <div key={competitor.id} className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4">
                          <div className="flex gap-4">
                            <div className="h-20 w-20 rounded-2xl bg-slate-100 dark:bg-white/10 overflow-hidden shrink-0">
                              {competitor.image_url ? (
                                <img src={competitor.image_url} alt={competitor.title} className="h-full w-full object-cover" />
                              ) : (
                                <div className="h-full w-full flex items-center justify-center text-violet-600">
                                  <Radar size={26} />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="font-black truncate mb-1">{competitor.title}</div>
                              <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                                {competitor.platform === "ozon" ? "Ozon" : "WB"} · проверено {competitor.last_checked_at ? new Date(competitor.last_checked_at).toLocaleString("ru-RU") : "—"}
                              </div>

                              <div className="grid grid-cols-3 gap-2">
                                <div className="rounded-2xl bg-slate-50 dark:bg-white/5 p-3">
                                  <div className="text-xs text-slate-500">Цена</div>
                                  <div className="font-black">{competitor.last_price ? `${competitor.last_price} ₽` : "—"}</div>
                                </div>
                                <div className="rounded-2xl bg-slate-50 dark:bg-white/5 p-3">
                                  <div className="text-xs text-slate-500">Рейтинг</div>
                                  <div className="font-black">{competitor.last_rating || "—"}</div>
                                </div>
                                <div className="rounded-2xl bg-slate-50 dark:bg-white/5 p-3">
                                  <div className="text-xs text-slate-500">Отзывы</div>
                                  <div className="font-black">{competitor.last_reviews_count ?? "—"}</div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 mt-4">
                            <button
                              onClick={() => refreshCompetitor(competitor.id)}
                              disabled={competitorActionLoading === competitor.id}
                              className="btn-outline flex-1 disabled:opacity-60"
                            >
                              <RefreshCw size={16} />
                              Проверить
                            </button>
                            <button
                              onClick={() => deleteCompetitor(competitor.id)}
                              disabled={competitorActionLoading === competitor.id}
                              className="btn-outline"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-5">
                  <div className="flex items-center gap-2 mb-5">
                    <Activity size={22} className="text-violet-600" />
                    <h3 className="text-xl font-black">Лента изменений</h3>
                  </div>

                  {competitorChanges.length === 0 ? (
                    <EmptyStateBox
                      title="Изменений пока нет"
                      text="Запустите проверку конкурента, чтобы увидеть изменения цены, рейтинга, фото или названия."
                    />
                  ) : (
                    <div className="space-y-3">
                      {competitorChanges.map((change) => (
                        <div key={change.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4">
                          <div className="flex items-start gap-3">
                            <div className="h-10 w-10 rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 flex items-center justify-center shrink-0">
                              {change.change_type === "price_drop" ? <TrendingDown size={20} /> : <Activity size={20} />}
                            </div>

                            <div>
                              <div className="font-black mb-1">{change.summary}</div>
                              <div className="text-sm text-slate-500 dark:text-slate-400">
                                {new Date(change.created_at).toLocaleString("ru-RU")}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>


<section id="marketplace-data" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Database size={22} className="text-violet-600" />
                <h2 className="card-title">Real Marketplace Data</h2>
              </div>

              <div className="mb-5">
                <OnboardingHint
                  title="Реальные данные карточки"
                  text="Вставьте ссылку WB/Ozon, чтобы получить title, цену, рейтинг, отзывы, фото и snapshot для AI-анализа."
                />
              </div>

              <div className="space-y-5">
                <div>
                  <label className="label">Ссылка на карточку</label>
                  <input
                    value={marketplaceUrl}
                    onChange={(e) => setMarketplaceUrl(e.target.value)}
                    placeholder="https://www.wildberries.ru/catalog/..."
                    className="input"
                  />
                </div>

                <button
                  onClick={parseMarketplaceData}
                  disabled={marketplaceParseLoading}
                  className="btn-primary w-full min-h-[56px] disabled:opacity-60"
                >
                  {marketplaceParseLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Получаем данные...
                    </span>
                  ) : (
                    <>
                      Получить данные карточки
                      <RefreshCw size={18} />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Database size={22} className="text-violet-600" />
                <h2 className="card-title">Product Snapshot</h2>
              </div>

              {marketplaceParseLoading ? (
                <SkeletonCard lines={7} />
              ) : !marketplaceProduct ? (
                <EmptyStateBox
                  title="Snapshot ещё не создан"
                  text="Вставьте ссылку WB/Ozon и получите реальные данные карточки."
                />
              ) : (
                <div className="space-y-5">
                  {marketplaceProduct.images?.[0] && (
                    <img
                      src={marketplaceProduct.images[0]}
                      alt={marketplaceProduct.title}
                      className="w-full max-h-[360px] object-contain rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10"
                    />
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <MiniStat title="Площадка" value={marketplaceProduct.platform === "ozon" ? "Ozon" : "WB"} />
                    <MiniStat title="Цена" value={marketplaceProduct.price ? `${marketplaceProduct.price} ₽` : "—"} />
                    <MiniStat title="Рейтинг" value={marketplaceProduct.rating || "—"} />
                    <MiniStat title="Отзывы" value={marketplaceProduct.reviews_count ?? "—"} />
                  </div>

                  <OutputBlock
                    title="Название"
                    text={marketplaceProduct.title}
                    disabled={false}
                    copied={copied === "marketplaceTitle"}
                    onCopy={() => copyText(marketplaceProduct.title || "", "marketplaceTitle")}
                  />

                  <OutputBlock
                    title="Raw snapshot"
                    text={JSON.stringify(marketplaceProduct, null, 2)}
                    disabled={false}
                    copied={copied === "marketplaceRaw"}
                    onCopy={() => copyText(JSON.stringify(marketplaceProduct, null, 2), "marketplaceRaw")}
                  />
                </div>
              )}
            </div>
          </section>


<section id="autopilot" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Rocket size={22} className="text-violet-600" />
                <h2 className="card-title">AI Autopilot</h2>
              </div>

              <div className="mb-5">
                <OnboardingHint
                  title="Одна кнопка — готовый проект"
                  text="AI Autopilot сам создаёт SEO, описание, Seller Score, концепцию инфографики, PNG-креативы и export pack."
                />
              </div>

              <div className="space-y-5">
                <div>
                  <label className="label">Ссылка на карточку WB/Ozon</label>
                  <input
                    value={autopilotUrl}
                    onChange={(e) => setAutopilotUrl(e.target.value)}
                    placeholder="https://www.wildberries.ru/catalog/..."
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Площадка</label>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => setAutopilotPlatform("wb")} className={autopilotPlatform === "wb" ? "btn-primary" : "btn-outline"}>
                      Wildberries
                    </button>
                    <button onClick={() => setAutopilotPlatform("ozon")} className={autopilotPlatform === "ozon" ? "btn-primary" : "btn-outline"}>
                      Ozon
                    </button>
                  </div>
                </div>

                <div>
                  <label className="label">Стиль креативов</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button onClick={() => setAutopilotStyle("clean")} className={autopilotStyle === "clean" ? "btn-primary" : "btn-outline"}>
                      Чистый
                    </button>
                    <button onClick={() => setAutopilotStyle("premium")} className={autopilotStyle === "premium" ? "btn-primary" : "btn-outline"}>
                      Премиум
                    </button>
                    <button onClick={() => setAutopilotStyle("bright")} className={autopilotStyle === "bright" ? "btn-primary" : "btn-outline"}>
                      Яркий
                    </button>
                  </div>
                </div>

                <label className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-6 min-h-[260px] flex flex-col items-center justify-center text-center cursor-pointer hover:border-violet-300 transition">
                  {autopilotPreview ? (
                    <img src={autopilotPreview} alt="Фото товара" className="max-h-[260px] rounded-2xl object-contain" />
                  ) : (
                    <div>
                      <div className="h-16 w-16 rounded-3xl bg-violet-100 text-violet-700 flex items-center justify-center mx-auto mb-4">
                        <PackageCheck size={30} />
                      </div>
                      <div className="font-black text-lg mb-2">Фото товара необязательно</div>
                      <div className="text-slate-500 dark:text-slate-400 leading-6">
                        Можно вставить ссылку, загрузить фото или использовать оба варианта.
                      </div>
                    </div>
                  )}

                  <input type="file" accept="image/*" onChange={handleAutopilotUpload} className="hidden" />
                </label>

                <button onClick={runAiAutopilot} disabled={autopilotLoading} className="btn-primary min-h-[58px] w-full disabled:opacity-60">
                  {autopilotLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      {autopilotStep || "AI Autopilot работает..."}
                    </span>
                  ) : (
                    <>
                      Запустить AI Autopilot
                      <Rocket size={18} />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <Rocket size={22} className="text-violet-600" />
                  <h2 className="card-title">Готовый AI-проект</h2>
                </div>

                {autopilotResult && (
                  <div className="flex items-center gap-2">
                    <button onClick={saveAutopilotProject} className="btn-primary">
                      <Save size={17} />
                      Сохранить проект
                    </button>
                    <button onClick={downloadAutopilotPack} className="btn-outline">
                      <Download size={17} />
                      ZIP
                    </button>
                  </div>
                )}
              </div>

              {autopilotLoading ? (
                <div className="space-y-4">
                  <div className="rounded-3xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-400/20 p-5">
                    <div className="font-black text-violet-800 dark:text-violet-200 mb-2">AI Autopilot работает</div>
                    <div className="text-violet-700 dark:text-violet-200 font-medium">{autopilotStep || "Запускаем pipeline..."}</div>
                  </div>
                  <SkeletonCard lines={8} />
                </div>
              ) : !autopilotResult ? (
                <EmptyStateBox
                  title="AI-проект ещё не создан"
                  text="Добавьте ссылку или фото товара и запустите AI Autopilot."
                />
              ) : (
                <div className="space-y-5">
                  <div className="rounded-3xl border border-violet-200 dark:border-violet-500/20 bg-violet-50 dark:bg-violet-500/10 p-6">
                    <div className="text-sm font-black uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300 mb-2">Seller Score</div>
                    <div className="text-6xl font-black text-violet-700 dark:text-violet-300">{autopilotResult.seller_score?.overall || 0}</div>
                    <div className="text-slate-600 dark:text-slate-300 font-medium">из 100</div>
                  </div>

                  {autopilotResult.infographic_image && (
                    <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                      <div className="font-black mb-3">Главная PNG-инфографика</div>
                      <img src={autopilotResult.infographic_image} alt="AI инфографика" className="w-full rounded-2xl" />
                    </div>
                  )}

                  {Array.isArray(autopilotResult.slides) && autopilotResult.slides.length > 0 && (
                    <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                      <div className="font-black mb-3">PNG-слайды</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {autopilotResult.slides.map((slide, index) => (
                          <img key={index} src={slide} alt={`Слайд ${index + 1}`} className="w-full rounded-2xl border border-slate-200 dark:border-white/10" />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                    <label className="label">Название проекта</label>
                    <input
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="Название проекта"
                      className="input"
                    />
                  </div>

                  <OutputBlock title="SEO title" text={autopilotResult.title} disabled={false} copied={copied === "autopilotTitle"} onCopy={() => copyText(autopilotResult.title, "autopilotTitle")} />
                  <OutputBlock title="Описание" text={autopilotResult.description} disabled={false} copied={copied === "autopilotDescription"} onCopy={() => copyText(autopilotResult.description, "autopilotDescription")} />
                  <OutputBlock title="SEO ключи" text={autopilotResult.seo_keywords} disabled={false} copied={copied === "autopilotSeo"} onCopy={() => copyText(autopilotResult.seo_keywords, "autopilotSeo")} />
                  <OutputBlock title="Рекомендации" text={autopilotResult.recommendations} disabled={false} copied={copied === "autopilotRecommendations"} onCopy={() => copyText(autopilotResult.recommendations, "autopilotRecommendations")} />
                </div>
              )}
            </div>
          </section>


<section id="infographic" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <WandSparkles size={22} className="text-violet-600" />
                <h2 className="card-title">Генерация инфографики для карточки</h2>
              </div>

              <div className="mb-5">
                <OnboardingHint
                  title="Что делает инструмент"
                  text="Загрузите фото товара, а ИИ подготовит структуру инфографики: заголовок, УТП, блоки преимуществ, тексты, композицию и промпт для дизайна."
                />
              </div>

              <div className="space-y-5">
                <div>
                  <label className="label">Площадка</label>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => setInfographicPlatform("wb")} className={infographicPlatform === "wb" ? "btn-primary" : "btn-outline"}>
                      Wildberries
                    </button>
                    <button onClick={() => setInfographicPlatform("ozon")} className={infographicPlatform === "ozon" ? "btn-primary" : "btn-outline"}>
                      Ozon
                    </button>
                  </div>
                </div>

                <div>
                  <label className="label">Стиль инфографики</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button onClick={() => setInfographicStyle("clean")} className={infographicStyle === "clean" ? "btn-primary" : "btn-outline"}>
                      Чистый
                    </button>
                    <button onClick={() => setInfographicStyle("premium")} className={infographicStyle === "premium" ? "btn-primary" : "btn-outline"}>
                      Премиум
                    </button>
                    <button onClick={() => setInfographicStyle("bright")} className={infographicStyle === "bright" ? "btn-primary" : "btn-outline"}>
                      Яркий
                    </button>
                  </div>
                </div>

                <label className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-6 min-h-[300px] flex flex-col items-center justify-center text-center cursor-pointer hover:border-violet-300 transition">
                  {infographicPreview ? (
                    <img src={infographicPreview} alt="Фото товара" className="max-h-[300px] rounded-2xl object-contain" />
                  ) : (
                    <div>
                      <div className="h-16 w-16 rounded-3xl bg-violet-100 text-violet-700 flex items-center justify-center mx-auto mb-4">
                        <WandSparkles size={30} />
                      </div>
                      <div className="font-black text-lg mb-2">Загрузите фото товара</div>
                      <div className="text-slate-500 dark:text-slate-400 leading-6">
                        ИИ проанализирует товар и предложит продающую структуру инфографики.
                      </div>
                    </div>
                  )}

                  <input type="file" accept="image/*" onChange={handleInfographicUpload} className="hidden" />
                </label>

                <button onClick={generateInfographicConcept} disabled={infographicLoading} className="btn-primary min-h-[54px] w-full disabled:opacity-60">
                  {infographicLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      ИИ создаёт инфографику...
                    </span>
                  ) : (
                    <>
                      Сгенерировать инфографику
                      <WandSparkles size={18} />
                    </>
                  )}
                </button>

                <button
                  onClick={generateInfographicImage}
                  disabled={infographicImageLoading || !infographicFile}
                  className="btn-outline min-h-[54px] w-full disabled:opacity-60"
                >
                  {infographicImageLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
                      Генерируем PNG...
                    </span>
                  ) : (
                    <>
                      Создать PNG-инфографику
                      <WandSparkles size={18} />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <FileText size={22} className="text-violet-600" />
                <h2 className="card-title">Концепция инфографики</h2>
              </div>

              
              {(infographicSlidesLoading || infographicSlidesImages.length > 0) && (
                <div className="mb-5 rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="font-black">AI multi-slide pack</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Готовые PNG-слайды для карточки товара</div>
                    </div>

                    {infographicSlidesImages.length > 0 && (
                      <button onClick={downloadInfographicZip} className="btn-outline">
                        Скачать ZIP
                      </button>
                    )}
                  </div>

                  {infographicSlidesLoading ? (
                    <SkeletonCard lines={6} />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {infographicSlidesImages.map((image, index) => (
                        <div key={index} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-3">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div className="font-black text-sm">Слайд {index + 1}</div>
                            <a href={image} download={`markethelper-slide-${index + 1}.png`} className="text-sm font-black text-violet-700 dark:text-violet-300">
                              PNG
                            </a>
                          </div>
                          <img src={image} alt={`AI слайд ${index + 1}`} className="w-full rounded-xl" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(backgroundRemoving || backgroundRemovedImage) && (
                <div className="mb-5 rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="font-black">Товар без фона</div>

                    {backgroundRemovedImage && (
                      <a href={backgroundRemovedImage} download="markethelper-product-transparent.png" className="btn-outline">
                        Скачать PNG
                      </a>
                    )}
                  </div>

                  {backgroundRemoving ? (
                    <SkeletonCard lines={4} />
                  ) : (
                    <img src={backgroundRemovedImage} alt="Товар без фона" className="w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80" />
                  )}
                </div>
              )}

{(infographicImageLoading || infographicImage) && (
                <div className="mb-5 rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="font-black">AI PNG-инфографика</div>

                    {infographicImage && (
                      <a
                        href={infographicImage}
                        download="markethelper-infographic.png"
                        className="btn-outline"
                      >
                        Скачать PNG
                      </a>
                    )}
                  </div>

                  {infographicImageLoading ? (
                    <SkeletonCard lines={5} />
                  ) : (
                    <img
                      src={infographicImage}
                      alt="AI PNG инфографика"
                      className="w-full rounded-2xl border border-slate-200 dark:border-white/10"
                    />
                  )}
                </div>
              )}

              {infographicLoading ? (
                <SkeletonCard lines={7} />
              ) : !infographicResult ? (
                <EmptyStateBox title="Инфографика ещё не создана" text="Загрузите фото товара и нажмите «Сгенерировать инфографику»." />
              ) : (
                <div className="space-y-4">
                  <OutputBlock title="Главный заголовок" text={infographicResult.main_headline} disabled={false} copied={copied === "infographicHeadline"} onCopy={() => copyText(infographicResult.main_headline, "infographicHeadline")} />
                  <OutputBlock title="Структура слайдов" text={infographicResult.slides} disabled={false} copied={copied === "infographicSlides"} onCopy={() => copyText(infographicResult.slides, "infographicSlides")} />
                  <OutputBlock title="Тексты для инфографики" text={infographicResult.copy_blocks} disabled={false} copied={copied === "infographicCopy"} onCopy={() => copyText(infographicResult.copy_blocks, "infographicCopy")} />
                  <OutputBlock title="Визуальная композиция" text={infographicResult.visual_layout} disabled={false} copied={copied === "infographicLayout"} onCopy={() => copyText(infographicResult.visual_layout, "infographicLayout")} />
                  <OutputBlock title="Промпт для генерации дизайна" text={infographicResult.design_prompt} disabled={false} copied={copied === "infographicPrompt"} onCopy={() => copyText(infographicResult.design_prompt, "infographicPrompt")} />
                </div>
              )}
            </div>
          </section>

<section id="photo" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <FileText size={22} className="text-violet-600" />
                <h2 className="card-title">AI Фото-анализ товара</h2>
              </div>

              <div className="space-y-5">
                <label className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-6 min-h-[260px] flex flex-col items-center justify-center text-center cursor-pointer hover:border-violet-300 transition">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Фото товара" className="max-h-[260px] rounded-2xl object-contain" />
                  ) : (
                    <div>
                      <div className="h-16 w-16 rounded-3xl bg-violet-100 text-violet-700 flex items-center justify-center mx-auto mb-4">
                        <FileText size={30} />
                      </div>
                      <div className="font-black text-lg mb-2">Загрузите фото товара</div>
                      <div className="text-slate-500 dark:text-slate-400 leading-6">
                        AI оценит первое фото, CTR потенциал, фон, композицию и читаемость инфографики.
                      </div>
                    </div>
                  )}

                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>

                <button onClick={analyzeПрофиductPhoto} disabled={photoLoading} className="btn-primary min-h-[54px] w-full disabled:opacity-60">
                  {photoLoading ? "AI анализирует фото..." : "Анализировать фото"}
                  <SearchCheck size={18} />
                </button>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Gauge size={22} className="text-violet-600" />
                <h2 className="card-title">Результат фото-анализа</h2>
              </div>

              {!photoResult ? (
                <EmptyState text="После загрузки фото AI оценит качество, CTR потенциал, продающий вид, композицию и даст рекомендации." />
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <ScoreCard title="Quality" value={photoResult.quality_score} />
                    <ScoreCard title="CTR" value={photoResult.ctr_score} />
                    <ScoreCard title="Design" value={photoResult.design_score} />
                  </div>

                  <OutputBlock
                    title="AI анализ изображения"
                    text={photoResult.analysis}
                    disabled={false}
                    copied={copied === "photoAnalysis"}
                    onCopy={() => copyText(photoResult.analysis, "photoAnalysis")}
                  />

                  <OutputBlock
                    title="Что улучшить"
                    text={photoResult.recommendations}
                    disabled={false}
                    copied={copied === "photoRecommendations"}
                    onCopy={() => copyText(photoResult.recommendations, "photoRecommendations")}
                  />

                  <OutputBlock
                    title="Идеи для инфографики"
                    text={photoResult.infographic_ideas}
                    disabled={false}
                    copied={copied === "photoInfographic"}
                    onCopy={() => copyText(photoResult.infographic_ideas, "photoInfographic")}
                  />
                </div>
              )}
            </div>
          </section>



          <section id="tracking" className="tools-two-col mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <BarChart3 size={22} className="text-violet-600" />
                <h2 className="card-title">Tracking товаров</h2>
              </div>

              <div className="space-y-4">
                <TextInput
                  label="Ссылка WB/Ozon"
                  value={trackingUrl}
                  onChange={setTrackingUrl}
                  placeholder="https://www.wildberries.ru/... или https://www.ozon.ru/..."
                />

                <TextInput
                  label="Название для себя"
                  value={trackingTitle}
                  onChange={setTrackingTitle}
                  placeholder="Например: конкурент сумки / мой товар"
                />

                <button
                  onClick={addTrackedПрофиduct}
                  disabled={trackingLoading}
                  className="btn-primary min-h-[54px] w-full disabled:opacity-60"
                >
                  {trackingLoading ? "Добавляем..." : "Добавить в мониторинг"}
                  <BarChart3 size={18} />
                </button>

                {trackingMessage && (
                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {trackingMessage}
                  </div>
                )}
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <BarChart3 size={22} className="text-violet-600" />
                  <h2 className="card-title">Отслеживаемые товары</h2>
                </div>

                <button onClick={async () => {
                  if (!user || !supabase) return

                  const { data } = await supabase
                    .from("tracked_products")
                    .select("*")
                    .eq("user_id", user.id)
                    .order("created_at", { ascending: false })
                    .limit(10)

                  setTrackedПрофиducts(data || [])
                }} className="btn-soft-white">
                  Обновить
                </button>
              </div>

              {!user ? (
                <EmptyState text="Войдите, чтобы отслеживать товары и получать alerts." />
              ) : trackedПрофиducts.length === 0 ? (
                <EmptyState text="Пока нет товаров в мониторинге. Добавьте ссылку WB/Ozon слева." />
              ) : (
                <div className="space-y-3">
                  {trackedПрофиducts.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-black mb-1 break-words">{item.title || item.url}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400 break-words">{item.url}</div>
                        </div>

                        <div className="flex gap-2 shrink-0">
                          <span className="rounded-xl bg-violet-100 text-violet-700 px-3 py-1.5 text-xs font-black">
                            {item.platform}
                          </span>
                          <span className="rounded-xl bg-emerald-100 text-emerald-700 px-3 py-1.5 text-xs font-black">
                            active
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>


<section id="parser" className="card mb-7 sm:mb-8 scroll-mt-24 lg:scroll-mt-8">
            <div className="flex items-center gap-2 mb-5">
              <SearchCheck size={22} className="text-violet-600" />
              <h2 className="card-title">AI анализ карточки WB/Ozon по ссылке</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 mb-5">
              <input
                value={parserUrl}
                onChange={(e) => setParserUrl(e.target.value)}
                placeholder="https://www.wildberries.ru/... или https://www.ozon.ru/..."
                className="input"
              />

              <button
                onClick={parseMarketplaceCard}
                disabled={parserLoading}
                className="btn-primary min-h-[54px] whitespace-nowrap"
              >
                {parserLoading ? "AI анализирует..." : "Анализировать"}
                <SearchCheck size={18} />
              </button>
            </div>

            {!parsedCard && (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/10 p-6 text-slate-500 dark:text-slate-400 leading-7">
                Вставьте ссылку товара WB или Ozon. AI проанализирует карточку, SEO, конверсию, описание и найдёт слабые места.
              </div>
            )}

            {parsedCard && (
              <div className="space-y-5">
                <div className="rounded-3xl border border-slate-200 dark:border-white/10 p-5 bg-slate-50 dark:bg-white/5">
                  <div className="flex flex-col lg:flex-row gap-5">
                    <div className="h-36 w-full lg:w-36 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-black text-4xl">
                      AI
                    </div>

                    <div className="flex-1">
                      <div className="text-2xl font-black mb-2">{parsedCard.title}</div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                        <MiniStat title="Площадка" value={parsedCard.platform} />
                        <MiniStat title="Цена" value={parsedCard.price} />
                        <MiniStat title="Рейтинг" value={parsedCard.rating} />
                        <MiniStat title="Отзывы" value={parsedCard.reviews} />
                      </div>

                      <div className="rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-4 leading-7 text-slate-600 dark:text-slate-300">
                        {parsedCard.description}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                  <div className="card">
                    <div className="text-xl font-black mb-4">AI SEO Audit</div>

                    <div className="grid grid-cols-3 gap-3 mb-5">
                      <MiniStat title="SEO" value={parsedAnalysis.seo_score} />
                      <MiniStat title="CVR" value={parsedAnalysis.cvr_score} />
                      <MiniStat title="Readability" value={parsedAnalysis.readability} />
                    </div>

                    <div className="space-y-3">
                      {parsedAnalysis.seo_issues.map((item, index) => (
                        <div key={index} className="rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-400/20 p-4 text-amber-800 dark:text-amber-200 leading-6">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <div className="text-xl font-black mb-4">AI рекомендации</div>

                    <div className="space-y-3">
                      {parsedAnalysis.recommendations.map((item, index) => (
                        <div key={index} className="rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/20 p-4 text-emerald-800 dark:text-emerald-200 leading-6">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="text-xl font-black mb-4">AI Conversion Audit</div>

                  <div className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 leading-7 text-slate-600 dark:text-slate-300">
                    {parsedAnalysis.conversion_audit}
                  </div>
                </div>
              </div>
            )}
          </section>


<section id="history" className="scroll-mt-24 lg:scroll-mt-8 mb-8">
            <SectionTitle>История аккаунта</SectionTitle>
            <div className="card">
              {!user ? (
                <div className="text-center py-8">
                  <History className="mx-auto mb-4 text-violet-600" size={34} />
                  <div className="font-bold text-lg mb-2">Войдите, чтобы видеть историю</div>
                  <p className="text-slate-600 dark:text-slate-300 mb-5">После входа здесь будут сохраняться расчёты, генерации и анализы.</p>
                  <button onClick={() => setAuthOpen(true)} className="btn-primary mx-auto">
                    Войти
                    <LogIn size={18} />
                  </button>
                </div>
              ) : historyLoading ? (
                <div className="text-slate-500">Загрузка истории...</div>
              ) : historyItems.length === 0 ? (
                <div className="text-slate-500">История пока пустая.</div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {historyItems.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                      <div className="text-xs font-bold uppercase tracking-wide text-violet-600 mb-2">{item.kind}</div>
                      <div className="font-bold mb-2 break-words">{item.title}</div>
                      <div className="text-sm leading-6 text-slate-600 dark:text-slate-300 line-clamp-3">{item.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section id="articles" className="scroll-mt-24 lg:scroll-mt-8 pb-8">
            <SectionTitle>Будущие статьи для трафика</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4 sm:gap-5">
              <Article title="Как рассчитать прибыль на Wildberries" />
              <Article title="Как написать описание товара для Ozon" color="emerald" />
              <Article title="Ошибки новичков на маркетплейсах" color="amber" />
            </div>
          </section>
              </div>
</main>
      </div>
    </div>
  )
}

function AuthModal({ email, setEmail, message, onClose, onEmail }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button onClick={onClose} className="absolute inset-0 bg-slate-950/60" />
      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-black">Вход в аккаунт</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Сохраняйте расчёты и анализы</p>
          </div>
          <button onClick={onClose} className="h-10 w-10 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center">
            <X size={22} />
          </button>
        </div>

        <div className="relative mb-4">
          <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="input pl-11" />
        </div>

        <button onClick={onEmail} className="btn-primary w-full">
          Отправить ссылку для входа
          <ArrowRight size={18} />
        </button>

        {message && <div className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{message}</div>}
      </div>
    </div>
  )
}

function Sidebar({ scrollTo, mobile = false, onClose, user, plan, onActivateПрофи, onAuth, onSignOut }) {
  return (
    <div className="h-full px-5 py-6 flex flex-col justify-between overflow-y-auto">
      <div>
        <div className="flex items-center justify-between gap-3 px-2 mb-8">
          <div className="flex items-center gap-3 min-w-0">
            <span className="brand-logo" />
            <div className="min-w-0">
              <div className="text-2xl font-black tracking-tight leading-tight">MarketHelper</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">AI tools for sellers</div>
            </div>
          </div>
          {mobile && <button onClick={onClose} className="h-10 w-10 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/10"><X size={22} /></button>}
        </div>

        <nav className="space-y-1">
          <button onClick={() => scrollTo("home")} className="nav-active"><LayoutDashboard size={21} /><span>Главная</span></button>
          <SidebarTitle>Инструменты</SidebarTitle>
          <MenuItem icon={Calculator} label="Калькулятор прибыли" onClick={() => scrollTo("calculator")} />
          <MenuItem icon={WandSparkles} label="AI Генератор" onClick={() => scrollTo("generator")} />
          <MenuItem icon={SearchCheck} label="AI Анализ карточки" onClick={() => scrollTo("analysis")} />
          <MenuItem icon={Link} label="Анализ конкурента" onClick={() => scrollTo("competitor")} />
          <MenuItem icon={SearchCheck} label="Parser AI" onClick={() => scrollTo("parser")} />
          <MenuItem icon={BarChart3} label="Tracking" onClick={() => scrollTo("tracking")} />
          <MenuItem icon={FileText} label="AI Фото-анализ" onClick={() => scrollTo("photo")} />
          <MenuItem icon={WandSparkles} label="Инфографика" onClick={() => scrollTo("infographic")} />
          <MenuItem icon={Database} label="Marketplace Data" onClick={() => scrollTo("marketplace-data")} />
          <MenuItem icon={Radar} label="Competitor Monitor" onClick={() => scrollTo("competitor-monitor")} />
          <MenuItem icon={Megaphone} label="AI Alerts" onClick={() => scrollTo("alerts")} />
          <MenuItem icon={Rocket} label="AI Autopilot" onClick={() => scrollTo("autopilot")} />
          <MenuItem icon={FolderOpen} label="Проекты" onClick={() => scrollTo("projects")} />
          <MenuItem icon={Gem} label="Профи и лимиты" onClick={() => scrollTo("pro")} />
          <MenuItem icon={History} label="История" onClick={() => scrollTo("history")} />
          <SidebarTitle>Полезное</SidebarTitle>
          <MenuItem icon={BookOpen} label="Гайды и статьи" onClick={() => scrollTo("articles")} />
        </nav>
      </div>

      <div className="space-y-4 pt-6">
        <div className="rounded-3xl bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-400/20 p-5">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 text-violet-600 shadow-sm"><Gem size={22} /></div>
          <div className="font-bold text-lg mb-2 leading-snug">Расширьте возможности</div>
          <div className="text-sm leading-6 text-slate-600 dark:text-slate-400 mb-5">Подключите Профи и получите доступ ко всем AI-функциям.</div>
          <button onClick={onActivateПрофи} className="btn-primary w-full">{plan === "pro" ? "Профи активен" : "Перейти на Профи"} <ArrowRight size={17} /></button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 shadow-sm">
          {user ? (
            <div>
              <div className="flex items-center gap-3 min-w-0 mb-3">
                <div className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-violet-600 to-indigo-500 text-white flex items-center justify-center font-bold">{user.email?.[0]?.toUpperCase() || "U"}</div>
                <div className="min-w-0">
                  <div className="font-semibold truncate">{user.email}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Аккаунт активен</div>
                </div>
              </div>
              <button onClick={onSignOut} className="btn-outline w-full"><LogOut size={17} /> Выйти</button>
            </div>
          ) : (
            <button onClick={onAuth} className="btn-outline w-full"><LogIn size={17} /> Войти</button>
          )}
        </div>
      </div>
    </div>
  )
}

function DesktopTopBar({ dark, credits, user, plan, usage, limit, onTheme, onCredits, onAuth, onSignOut }) {
  return (
    <header className="hidden lg:flex min-h-16 items-center justify-end gap-4 mb-6">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 px-5 py-3 flex items-center gap-4 shadow-sm">
        <Star size={20} className="text-amber-400 shrink-0" />
        <div className="text-sm leading-5 whitespace-nowrap"><span className="text-violet-700 dark:text-violet-300 font-semibold">План:</span><span className="font-bold"> {plan === "pro" ? "Профи" : `Free ${usage.ai_requests || 0}/${limit}`}</span></div>
        <div className="h-5 w-px bg-slate-200 dark:bg-white/10" />
        <button onClick={onCredits} className="text-sm font-semibold text-violet-700 dark:text-violet-300">Пополнить</button>
      </div>
      {user ? <button onClick={onSignOut} className="btn-soft"><LogOut size={17} /> Выйти</button> : <button onClick={onAuth} className="btn-soft"><LogIn size={17} /> Войти</button>}
      <button onClick={onTheme} className="icon-btn">{dark ? <Sun size={22} /> : <Moon size={22} />}</button>
      <button onClick={() => alert("Новых уведомлений нет")} className="icon-btn relative"><Bell size={22} /><span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-violet-600" /></button>
    </header>
  )
}

function MobileTopBar({ dark, credits, user, plan, usage, limit, onMenu, onTheme, onCredits, onAuth }) {
  return (
    <header className="sticky top-0 z-40 lg:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-white/10 px-4 py-3 flex items-center justify-between gap-3">
      <button onClick={onMenu} className="h-11 w-11 rounded-2xl bg-slate-100 dark:bg-white/10 flex items-center justify-center"><Menu size={23} /></button>
      <div className="flex items-center gap-2 min-w-0"><span className="brand-logo" /><div className="font-black text-lg truncate">MarketHelper</div></div>
      <div className="flex items-center gap-2">
        {!user && <button onClick={onAuth} className="h-11 px-3 rounded-2xl bg-violet-50 text-violet-700 font-bold text-xs">Войти</button>}
        <button onClick={onCredits} className="hidden xs:flex h-10 px-3 rounded-2xl bg-violet-50 text-violet-700 font-bold text-xs items-center justify-center">{plan === "pro" ? "ПРОФИ" : `${usage.ai_requests || 0}/${limit}`}</button>
        <button onClick={onTheme} className="h-11 w-11 rounded-2xl bg-slate-100 dark:bg-white/10 flex items-center justify-center">{dark ? <Sun size={21} /> : <Moon size={21} />}</button>
      </div>
    </header>
  )
}









  async function loadUsageStatus() {
    if (!user) return

    try {
      setUsageLoading(true)

      const response = await fetch("/api/usage/status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка загрузки лимитов")
      }

      setUsageStatus(data)
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setUsageLoading(false)
    }
  }

  async function loadProjects() {
    if (!user || !supabase) return

    try {
      setProjectsLoading(true)

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false })
        .limit(20)

      if (error) throw error

      setProjects(data || [])
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setProjectsLoading(false)
    }
  }

  async function saveAutopilotProject() {
    if (!user || !supabase) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы сохранить проект.")
      return
    }

    if (!autopilotResult) {
      toast.error("Сначала запустите AI Autopilot")
      return
    }

    try {
      const title =
        projectTitle.trim() ||
        autopilotResult.title ||
        "AI проект товара"

      const { error } = await supabase
        .from("projects")
        .insert({
          user_id: user.id,
          title,
          platform: autopilotPlatform,
          product_url: autopilotUrl,
          preview_image:
            autopilotResult.infographic_image ||
            autopilotResult.slides?.[0] ||
            autopilotPreview ||
            null,
          seller_score: autopilotResult.seller_score?.overall || null,
          result: autopilotResult
        })

      if (error) throw error

      toast.success("Проект сохранён")
      setProjectTitle("")
      await loadProjects()
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function deleteProject(id) {
    if (!user || !supabase) return

    try {
      const { error } = await supabase
        .from("projects")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) throw error

      toast.success("Проект удалён")

      if (selectedProject?.id === id) {
        setSelectedProject(null)
      }

      await loadProjects()
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function downloadProjectZip(project) {
    const result = project?.result

    if (!result) {
      toast.error("В проекте нет данных для экспорта")
      return
    }

    const zip = new JSZip()

    zip.file("project-title.txt", project.title || "")
    zip.file("title.txt", result.title || "")
    zip.file("description.txt", result.description || "")
    zip.file("seo-keywords.txt", result.seo_keywords || "")
    zip.file("seller-score.json", JSON.stringify(result.seller_score || {}, null, 2))
    zip.file("recommendations.txt", result.recommendations || "")
    zip.file("infographic-concept.txt", result.infographic_concept || "")
    zip.file("project.json", JSON.stringify(result, null, 2))

    if (result.infographic_image) {
      const base64 = result.infographic_image.replace(/^data:image\/png;base64,/, "")
      zip.file("infographic.png", base64, { base64: true })
    }

    if (Array.isArray(result.slides)) {
      result.slides.forEach((slide, index) => {
        const base64 = slide.replace(/^data:image\/png;base64,/, "")
        zip.file(`slide-${index + 1}.png`, base64, { base64: true })
      })
    }

    const blob = await zip.generateAsync({ type: "blob" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${(project.title || "markethelper-project").replace(/[^\wа-яА-ЯёЁ-]+/g, "-")}.zip`
    link.click()
    URL.revokeObjectURL(url)
  }

  function openProject(project) {
    setSelectedProject(project)
    toast.success("Проект открыт")
  }

  function handleAutopilotUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setAutopilotFile(file)
    setAutopilotPreview(URL.createObjectURL(file))
    setAutopilotResult(null)
  }




  async function loadAlerts() {
    if (!user) return

    try {
      setAlertsLoading(true)

      const response = await fetch(`/api/alerts?user_id=${user.id}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка загрузки уведомлений")
      }

      setAlerts(data.alerts || [])
      setAlertsUnread(data.unread || 0)
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setAlertsLoading(false)
    }
  }

  async function markAlertRead(alertId) {
    if (!user) return

    try {
      const response = await fetch("/api/alerts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          alert_id: alertId,
          action: "mark_read"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка обновления уведомления")
      }

      await loadAlerts()
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function markAllAlertsRead() {
    if (!user) return

    try {
      const response = await fetch("/api/alerts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          action: "mark_all_read"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка обновления уведомлений")
      }

      toast.success("Все уведомления прочитаны")
      await loadAlerts()
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function clearAlerts() {
    if (!user) return

    try {
      const response = await fetch("/api/alerts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          action: "clear"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка очистки уведомлений")
      }

      toast.success("Уведомления очищены")
      await loadAlerts()
    } catch (error) {
      setLimitMessage(error.message)
    }
  }

  async function runMonitoringNow() {
    if (!user) return

    try {
      setAutomationLoading(true)

      const response = await fetch("/api/automation/run-monitoring", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка автоматической проверки")
      }

      toast.success(`Проверено конкурентов: ${data.checked || 0}`)
      await loadCompetitors()
      await loadAlerts()
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setAutomationLoading(false)
    }
  }

  async function loadCompetitors() {
    if (!user) return

    try {
      setCompetitorsLoading(true)

      const response = await fetch(`/api/competitors?user_id=${user.id}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка загрузки конкурентов")
      }

      setCompetitors(data.competitors || [])
      setCompetitorChanges(data.changes || [])
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setCompetitorsLoading(false)
    }
  }

  async function addCompetitor() {
    if (!user) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы отслеживать конкурентов.")
      return
    }

    if (!competitorMonitorUrl.trim()) {
      setLimitMessage("Вставьте ссылку на карточку конкурента.")
      return
    }

    try {
      setCompetitorActionLoading("add")

      const response = await fetch("/api/competitors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          url: competitorMonitorUrl
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка добавления конкурента")
      }

      toast.success("Конкурент добавлен")
      setCompetitorMonitorUrl("")
      await loadCompetitors()
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setCompetitorActionLoading("")
    }
  }

  async function refreshCompetitor(competitorId) {
    if (!user) return

    try {
      setCompetitorActionLoading(competitorId)

      const response = await fetch("/api/competitors/refresh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          competitor_id: competitorId
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка обновления конкурента")
      }

      if (data.changes?.length) {
        toast.success(`Найдено изменений: ${data.changes.length}`)
      } else {
        toast.success("Изменений не найдено")
      }

      await loadCompetitors()
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setCompetitorActionLoading("")
    }
  }

  async function deleteCompetitor(competitorId) {
    if (!user) return

    try {
      setCompetitorActionLoading(competitorId)

      const response = await fetch("/api/competitors/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          competitor_id: competitorId
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка удаления конкурента")
      }

      toast.success("Конкурент удалён")
      await loadCompetitors()
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setCompetitorActionLoading("")
    }
  }

  async function parseMarketplaceData() {
    if (!marketplaceUrl.trim()) {
      setLimitMessage("Вставьте ссылку на карточку WB/Ozon.")
      return
    }

    try {
      setMarketplaceParseLoading(true)
      setLimitMessage("")
      setMarketplaceProduct(null)

      const response = await fetch("/api/marketplace/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          url: marketplaceUrl,
          user_id: user?.id,
          save_snapshot: Boolean(user?.id)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка парсинга карточки")
      }

      setMarketplaceProduct(data)
      setSellerScoreUrl(marketplaceUrl)
      setAutopilotUrl(marketplaceUrl)
      toast.success("Данные карточки получены")
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setMarketplaceParseLoading(false)
    }
  }

  async function runAiAutopilot() {
    if (!(await canUseAi())) return

    if (!autopilotUrl.trim() && !autopilotFile) {
      setLimitMessage("Добавьте ссылку на карточку или загрузите фото товара.")
      return
    }

    try {
      setAutopilotLoading(true)
      setAutopilotResult(null)
      setLimitMessage("")

      const formData = new FormData()
      formData.append("user_id", user.id)
      formData.append("url", autopilotUrl)
      formData.append("platform", autopilotPlatform)
      formData.append("style", autopilotStyle)

      if (autopilotFile) {
        formData.append("image", autopilotFile)
      }

      setAutopilotStep("AI анализирует товар и нишу...")

      const response = await fetch("/api/ai-autopilot", {
        method: "POST",
        body: formData
      })

      setAutopilotStep("Готовим SEO, описание и seller score...")

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка AI Autopilot")
      }

      setAutopilotStep("Собираем готовый проект...")
      setAutopilotResult(data)

      await spendCredit()
      toast.success("AI Autopilot завершил проект")
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setAutopilotLoading(false)
      setAutopilotStep("")
    }
  }

  async function downloadAutopilotPack() {
    if (!autopilotResult) {
      toast.error("Сначала запустите AI Autopilot")
      return
    }

    const zip = new JSZip()

    zip.file("title.txt", autopilotResult.title || "")
    zip.file("description.txt", autopilotResult.description || "")
    zip.file("seo-keywords.txt", autopilotResult.seo_keywords || "")
    zip.file("seller-score.json", JSON.stringify(autopilotResult.seller_score || {}, null, 2))
    zip.file("recommendations.txt", autopilotResult.recommendations || "")
    zip.file("infographic-concept.txt", autopilotResult.infographic_concept || "")
    zip.file("project.json", JSON.stringify(autopilotResult, null, 2))

    if (autopilotResult.infographic_image) {
      const base64 = autopilotResult.infographic_image.replace(/^data:image\/png;base64,/, "")
      zip.file("infographic.png", base64, { base64: true })
    }

    if (Array.isArray(autopilotResult.slides)) {
      autopilotResult.slides.forEach((slide, index) => {
        const base64 = slide.replace(/^data:image\/png;base64,/, "")
        zip.file(`slide-${index + 1}.png`, base64, { base64: true })
      })
    }

    const blob = await zip.generateAsync({ type: "blob" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "markethelper-autopilot-pack.zip"
    link.click()
    URL.revokeObjectURL(url)
  }

  async function generateInfographicSlides() {
    if (!(await canUseAi())) return

    if (!infographicFile) {
      setLimitMessage("Загрузите фото товара для генерации слайдов.")
      return
    }

    try {
      setInfographicSlidesLoading(true)
      setLimitMessage("")
      setInfographicSlidesImages([])

      const formData = new FormData()
      formData.append("user_id", user.id)
      formData.append("image", infographicFile)
      formData.append("platform", infographicPlatform)
      formData.append("style", infographicStyle)
      formData.append("slides_count", "5")

      if (infographicResult?.design_prompt) {
        formData.append("design_prompt", infographicResult.design_prompt)
      }

      const response = await fetch("/api/generate-infographic-slides", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка генерации слайдов")
      }

      setInfographicSlidesImages(data.images || [])
      await spendCredit()
      toast.success("Набор слайдов создан")
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setInfographicSlidesLoading(false)
    }
  }

  async function removeProductBackground() {
    if (!(await canUseAi())) return

    if (!infographicFile) {
      setLimitMessage("Загрузите фото товара для удаления фона.")
      return
    }

    try {
      setBackgroundRemoving(true)
      setLimitMessage("")
      setBackgroundRemovedImage("")

      const formData = new FormData()
      formData.append("user_id", user.id)
      formData.append("image", infographicFile)

      const response = await fetch("/api/remove-background", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка удаления фона")
      }

      setBackgroundRemovedImage(`data:image/png;base64,${data.image}`)
      toast.success("Фон подготовлен")
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setBackgroundRemoving(false)
    }
  }

  async function downloadInfographicZip() {
    if (!infographicSlidesImages.length) {
      toast.error("Сначала сгенерируйте слайды")
      return
    }

    const zip = new JSZip()

    infographicSlidesImages.forEach((image, index) => {
      const base64 = image.replace(/^data:image\/png;base64,/, "")
      zip.file(`markethelper-slide-${index + 1}.png`, base64, { base64: true })
    })

    if (infographicResult) {
      zip.file("infographic-concept.json", JSON.stringify(infographicResult, null, 2))
    }

    const blob = await zip.generateAsync({ type: "blob" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "markethelper-infographic-pack.zip"
    link.click()
    URL.revokeObjectURL(url)
  }

  async function generateInfographicImage() {
    if (!(await canUseAi())) return

    if (!infographicFile) {
      setLimitMessage("Загрузите фото товара для генерации PNG-инфографики.")
      return
    }

    try {
      setInfographicImageLoading(true)
      setLimitMessage("")

      const formData = new FormData()
      formData.append("user_id", user.id)
      formData.append("image", infographicFile)
      formData.append("platform", infographicPlatform)
      formData.append("style", infographicStyle)

      if (infographicResult?.design_prompt) {
        formData.append("design_prompt", infographicResult.design_prompt)
      }

      const response = await fetch("/api/generate-infographic-image", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка генерации PNG-инфографики")
      }

      setInfographicImage(`data:image/png;base64,${data.image}`)
      await spendCredit()
      toast.success("PNG-инфографика создана")
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setInfographicImageLoading(false)
    }
  }

  function handleInfographicUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setInfographicFile(file)
    setInfographicPreview(URL.createObjectURL(file))
    setInfographicResult(null)
    setInfographicImage("")
    setInfographicSlidesImages([])
    setBackgroundRemovedImage("")
  }

  async function generateInfographicConcept() {
    if (!(await canUseAi())) return

    if (!infographicFile) {
      setLimitMessage("Загрузите фото товара для генерации инфографики.")
      return
    }

    try {
      setInfographicLoading(true)
      setLimitMessage("")

      const formData = new FormData()
      formData.append("user_id", user.id)
      formData.append("image", infographicFile)
      formData.append("platform", infographicPlatform)
      formData.append("style", infographicStyle)

      const response = await fetch("/api/infographic-generator", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка генерации инфографики")
      }

      setInfographicResult(data)
      await spendCredit()
      toast.success("Концепция инфографики создана")
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setInfographicLoading(false)
    }
  }

  function handlePhotoUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
    setPhotoResult(null)
  }

  async function analyzeПрофиductPhoto() {
    if (!(await canUseAi())) return

    if (!photoFile) {
      setLimitMessage("Загрузите фото товара.")
      return
    }

    try {
      setPhotoLoading(true)
      setLimitMessage("")

      const formData = new FormData()
      formData.append("image", photoFile)

      const response = await fetch("/api/photo-analysis", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка анализа фото")
      }

      setPhotoResult(data)
      await spendCredit()
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setPhotoLoading(false)
    }
  }


  async function addTrackedПрофиduct() {
    if (!user || !supabase) {
      setAuthOpen(true)
      setAuthMessage("Войдите, чтобы отслеживать товары.")
      return
    }

    if (!trackingUrl.trim()) {
      setTrackingMessage("Вставьте ссылку WB/Ozon.")
      return
    }

    try {
      setTrackingLoading(true)
      setTrackingMessage("")

      const platform = trackingUrl.includes("ozon")
        ? "ozon"
        : trackingUrl.includes("wildberries")
          ? "wildberries"
          : "unknown"

      const response = await fetch("/api/tracking/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          url: trackingUrl,
          platform,
          title: trackingTitle || trackingUrl
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Не удалось добавить товар")
      }

      setTrackingMessage("Товар добавлен в мониторинг. Scraper job поставлен в очередь.")
      setTrackedПрофиducts((prev) => [data.product, ...prev])
      setTrackingUrl("")
      setTrackingTitle("")

      await fetch("/api/jobs/enqueue", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type: "scrape_product",
          payload: {
            product_id: data.product.id,
            url: data.product.url,
            platform: data.product.platform
          }
        })
      })
    } catch (error) {
      setTrackingMessage(error.message)
    } finally {
      setTrackingLoading(false)
    }
  }
async function parseMarketplaceCard() {
    if (!(await canUseAi())) return

    if (!parserUrl.trim()) {
      setLimitMessage("Вставьте ссылку WB или Ozon.")
      return
    }

    try {
      setParserLoading(true)
      setLimitMessage("")

      const response = await fetch("/api/parser/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          url: parserUrl
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Ошибка анализа карточки")
      }

      setParsedCard(data.card)
      setParsedAnalysis(data.analysis)

      await spendCredit()
    } catch (error) {
      setLimitMessage(error.message)
    } finally {
      setParserLoading(false)
    }
  }

function getMonthKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

function cleanNumber(value) {
  const n = Number(String(value).replace(/\s/g, "").replace(",", "."))
  return Number.isFinite(n) ? n : 0
}

function formatMoney(value) {
  return Math.round(value).toLocaleString("ru-RU")
}

function SidebarTitle({ children }) {
  return <div className="pt-7 pb-2 px-4 text-xs font-bold uppercase tracking-wider text-violet-500">{children}</div>
}

function MenuItem({ icon: Icon, label, badge, onClick }) {
  return (
    <button onClick={onClick} className="nav-item">
      <div className="flex items-center gap-3 min-w-0"><Icon size={21} className="text-slate-500 shrink-0" /><span className="font-medium truncate">{label}</span></div>
      {badge && <span className="rounded-full bg-violet-100 text-violet-700 text-xs font-semibold px-2.5 py-1 shrink-0">{badge}</span>}
    </button>
  )
}

function ActionCard({ icon: Icon, title, text, color, onClick }) {
  return (
    <button onClick={onClick} className="action-card">
      <div className={`h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br ${color} text-white flex items-center justify-center shadow-lg`}><Icon size={28} /></div>
      <div className="min-w-0 flex-1"><div className="font-bold mb-1 text-slate-900 dark:text-white leading-snug">{title}</div><div className="text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</div></div>
      <ArrowRight size={21} className="text-violet-600 shrink-0 hidden sm:block" />
    </button>
  )
}

function PlatformButton({ active, onClick, code, label, blue }) {
  return (
    <button onClick={onClick} className={`rounded-xl border py-3 px-3 font-bold flex items-center justify-center gap-2 text-sm leading-5 ${active ? (blue ? "border-blue-300 bg-blue-50 dark:bg-blue-500/15 text-blue-800 dark:text-blue-300" : "border-violet-300 bg-violet-50 dark:bg-violet-500/15 text-violet-800 dark:text-violet-300") : "border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"}`}>
      <span className={`h-6 w-6 shrink-0 rounded-lg ${blue ? "bg-blue-600" : "bg-violet-600"} text-white flex items-center justify-center text-xs`}>{code}</span><span className="truncate">{label}</span>
    </button>
  )
}

function Field({ label, value, onChange }) {
  return <div><label className="label">{label}</label><div className="relative"><input value={value} inputMode="decimal" onChange={(e) => onChange(e.target.value)} className="input pr-9" /><BadgeRussianRuble size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" /></div></div>
}

function TextInput({ label, value, onChange, placeholder }) {
  return <div><label className="label">{label}</label><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || ""} className="input" /></div>
}

function TextArea({ label, value, onChange, minHeight = "min-h-[120px]" }) {
  return <div><label className="label">{label}</label><textarea value={value} onChange={(e) => onChange(e.target.value)} className={`input ${minHeight} resize-y leading-7`} /></div>
}

function Metric({ title, value, badge }) {
  return (
    <div className="rounded-2xl p-4 sm:p-5 border bg-violet-50 dark:bg-violet-500/10 border-violet-100 dark:border-violet-400/20 min-w-0">
      <div className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-5">{title}</div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="text-[34px] sm:text-4xl xl:text-[42px] leading-none font-black tracking-tight text-violet-700 dark:text-violet-300 break-words">{value}</div>
        <div className="rounded-xl px-3 py-1.5 text-sm font-bold bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">{badge}</div>
      </div>
    </div>
  )
}




function UsageLimitCard({ title, used, limit }) {
  const percent = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-5">
      <div className="text-sm font-black text-slate-500 dark:text-slate-400 mb-2">{title}</div>
      <div className="text-3xl font-black mb-3">
        {used} / {limit === 0 ? "—" : limit}
      </div>

      <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
        <div className="h-full rounded-full bg-violet-600" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

function DashboardPlanCard({ name, price, period = "/ мес", desc, features, popular = false, active = false, onClick }) {
  return (
    <div className={`relative rounded-3xl border p-5 transition ${
      popular
        ? "border-violet-400 bg-violet-50 dark:bg-violet-500/10"
        : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5"
    }`}>
      {popular && (
        <div className="absolute -top-3 right-4 rounded-full bg-violet-600 text-white px-3 py-1 text-xs font-black">
          Популярный
        </div>
      )}

      <div className="text-xl font-black mb-1">{name}</div>
      <div className="text-slate-500 dark:text-slate-400 text-sm font-bold mb-5">{desc}</div>

      <div className="text-3xl font-black text-violet-700 dark:text-violet-300 mb-5">
        {price}{price !== "0 ₽" && <span className="text-sm text-slate-500 dark:text-slate-400"> {period}</span>}
      </div>

      <div className="space-y-3 mb-6 text-sm font-bold text-slate-600 dark:text-slate-300">
        {features.map((feature) => (
          <div key={feature}>✓ {feature}</div>
        ))}
      </div>

      <button onClick={onClick} className={active ? "btn-primary w-full" : "btn-outline w-full"}>
        {active ? "Текущий тариф" : "Выбрать"}
      </button>
    </div>
  )
}

function UsageLine({ title, value, max }) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between gap-3 mb-2 text-sm font-black">
        <span>{title}</span>
        <span>{value} / {max === 0 ? "—" : max}</span>
      </div>

      <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
        <div className="h-full rounded-full bg-violet-600" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

function MiniStat({ title, value }) {
  return <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 p-3 sm:p-4 min-w-0"><div className="text-xs leading-5 text-slate-500 dark:text-slate-400 mb-2 min-h-[20px]">{title}</div><div className="font-extrabold text-base sm:text-lg leading-tight break-words">{value}</div></div>
}

function OutputBlock({ title, text, onCopy, copied, disabled }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
        <div className="font-bold text-lg leading-snug">{title}</div>
        <button disabled={disabled} onClick={onCopy} className="btn-soft-white disabled:opacity-40 w-full sm:w-auto justify-center">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Скопировано" : "Копировать"}</button>
      </div>
      <div className="whitespace-pre-line text-slate-700 dark:text-slate-200 leading-7 break-words">{text}</div>
    </div>
  )
}

function ScoreCard({ title, value }) {
  const safe = Number.isFinite(Number(value)) ? Number(value) : 0
  const color = safe >= 80 ? "text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-500/15" : safe >= 60 ? "text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-500/15" : "text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-500/15"

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 p-4 min-w-0">
      <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">{title}</div>
      <div className={`rounded-xl px-3 py-2 inline-flex text-2xl font-black ${color}`}>{safe}%</div>
    </div>
  )
}

function EmptyState({ text }) {
  return <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-5 text-slate-600 dark:text-slate-300 leading-7">{text}</div>
}

function Article({ title, color = "violet" }) {
  const colorClass = color === "emerald" ? "bg-emerald-100 text-emerald-700" : color === "amber" ? "bg-amber-100 text-amber-700" : "bg-violet-100 text-violet-700"
  return <button onClick={() => alert("Статья будет добавлена позже")} className="article-card"><div className={`h-12 w-12 shrink-0 rounded-2xl flex items-center justify-center ${colorClass}`}><FileText size={22} /></div><div className="font-extrabold leading-6 flex-1 min-w-0 text-slate-900 dark:text-white">{title}</div><ArrowRight size={22} className="text-violet-600 shrink-0 hidden sm:block" /></button>
}

function SectionTitle({ children }) {
  return <h2 className="text-xl font-black mb-4 tracking-tight text-slate-950 dark:text-white">{children}</h2>
}
