"use client"

import { Lightbulb } from "lucide-react"

export default function OnboardingHint({
  title = "Быстрый старт",
  text = "Начните с калькулятора прибыли, затем сгенерируйте описание и проверьте карточку через ИИ-анализ."
}) {
  return (
    <div className="rounded-2xl bg-violet-50 border border-violet-200 dark:bg-violet-500/10 dark:border-violet-400/20 p-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-violet-700 dark:bg-white/10 dark:text-violet-300">
          <Lightbulb size={22} />
        </div>
        <div>
          <div className="font-black text-violet-900 dark:text-violet-200 mb-1">{title}</div>
          <p className="text-violet-700 dark:text-violet-200/90 font-medium leading-7">{text}</p>
        </div>
      </div>
    </div>
  )
}
