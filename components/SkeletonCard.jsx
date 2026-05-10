"use client"

export default function SkeletonCard({ lines = 3 }) {
  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 animate-pulse">
      <div className="h-5 w-44 bg-slate-200 dark:bg-white/10 rounded-lg mb-5" />
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`h-4 bg-slate-200 dark:bg-white/10 rounded-lg ${index === lines - 1 ? "w-3/4" : "w-full"}`}
          />
        ))}
      </div>
    </div>
  )
}
