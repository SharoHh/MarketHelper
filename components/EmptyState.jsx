"use client"

import { Sparkles } from "lucide-react"

export default function EmptyStateBox({
  title = "Пока нет результатов",
  text = "Запустите инструмент, чтобы увидеть результат здесь."
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
        <Sparkles size={26} />
      </div>
      <h3 className="text-xl font-black mb-2">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 font-medium leading-7 max-w-md mx-auto">{text}</p>
    </div>
  )
}
