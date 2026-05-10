"use client"

import { useEffect, useState } from "react"
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CreditCard,
  Database,
  RefreshCw,
  Shield,
  Users,
  Zap
} from "lucide-react"

function AdminStat({ title, value, icon: Icon }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-black text-slate-500 mb-2">{title}</div>
          <div className="text-4xl font-black text-slate-950">{value}</div>
        </div>

        <div className="h-14 w-14 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
          <Icon size={26} />
        </div>
      </div>
    </div>
  )
}

function AdminFeed({ title, items, render }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-black mb-5">{title}</h2>

      {!items?.length ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500 font-bold">
          Нет данных
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={item.id || index} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              {render(item)}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function AdminPage() {
  const [secret, setSecret] = useState("")
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function loadAdminMetrics() {
    try {
      setLoading(true)
      setError("")

      const response = await fetch("/api/admin/metrics", {
        headers: {
          "x-admin-secret": secret
        }
      })

      const json = await response.json()

      if (!response.ok) {
        throw new Error(json?.error || "Ошибка загрузки админ-панели")
      }

      setData(json)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_ADMIN_SECRET_REQUIRED) {
      loadAdminMetrics()
    }
  }, [])

  const metrics = data?.metrics || {}

  return (
    <main className="min-h-screen bg-slate-50 p-6 lg:p-10">
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
          <div>
            <div className="inline-flex rounded-full bg-violet-100 text-violet-700 px-4 py-2 text-sm font-black mb-4">
              Админ-панель
            </div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-slate-950">
              Админ-панель MarketHelper
            </h1>
            <p className="text-slate-500 font-bold mt-3">
              Производственные метрики, использование AI, ошибки и платежи в одном месте.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <input
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="ADMIN_SECRET"
                className="rounded-2xl border border-slate-200 px-4 py-3 font-bold outline-none focus:ring-2 focus:ring-violet-300"
              />
              <button
                onClick={loadAdminMetrics}
                disabled={loading}
                className="rounded-2xl bg-violet-600 text-white px-5 py-3 font-black disabled:opacity-60 flex items-center gap-2"
              >
                <RefreshCw size={18} />
                {loading ? "Загрузка..." : "Загрузить"}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-3xl bg-red-50 border border-red-200 text-red-700 p-5 font-black mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <AdminStat title="Пользователи" value={metrics.users || 0} icon={Users} />
          <AdminStat title="AI-запросы" value={metrics.aiUsage || 0} icon={Zap} />
          <AdminStat title="Проекты" value={metrics.projects || 0} icon={Database} />
          <AdminStat title="Ошибки" value={metrics.errors || 0} icon={AlertTriangle} />
          <AdminStat title="Уведомления" value={metrics.alerts || 0} icon={Activity} />
          <AdminStat title="Конкуренты" value={metrics.competitors || 0} icon={BarChart3} />
          <AdminStat title="Снимки данных" value={metrics.snapshots || 0} icon={Shield} />
          <AdminStat title="Платежи" value={metrics.payments || 0} icon={CreditCard} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black mb-5">Тарифы</h2>
            <div className="space-y-3">
              {Object.entries(data?.plans || {}).map(([plan, count]) => (
                <div key={plan} className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="font-black">{plan}</div>
                  <div className="rounded-full bg-violet-100 text-violet-700 px-3 py-1 text-sm font-black">{count}</div>
                </div>
              ))}
            </div>
          </div>

          <AdminFeed
            title="Последние AI-запросы"
            items={data?.recentUsage || []}
            render={(item) => (
              <div>
                <div className="font-black">{item.action_type}</div>
                <div className="text-sm text-slate-500">стоимость: {item.action_cost} · {new Date(item.created_at).toLocaleString("ru-RU")}</div>
              </div>
            )}
          />

          <AdminFeed
            title="Последние платежи"
            items={data?.recentPayments || []}
            render={(item) => (
              <div>
                <div className="font-black">{item.amount || "—"} {item.currency || "RUB"}</div>
                <div className="text-sm text-slate-500">{item.status || "неизвестно"} · {new Date(item.created_at).toLocaleString("ru-RU")}</div>
              </div>
            )}
          />
        </div>

        <AdminFeed
          title="Последние ошибки"
          items={data?.recentErrors || []}
          render={(item) => (
            <div>
              <div className="font-black text-red-700">{item.message}</div>
              <div className="text-sm text-slate-500">{item.type} · {item.route} · {new Date(item.created_at).toLocaleString("ru-RU")}</div>
            </div>
          )}
        />
      </div>
    </main>
  )
}
