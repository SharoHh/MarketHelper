"use client"

export default function LoadingButton({
  loading = false,
  children,
  loadingText = "Загрузка...",
  className = "btn-primary",
  disabled,
  ...props
}) {
  return (
    <button disabled={disabled || loading} className={`${className} disabled:opacity-60 disabled:cursor-not-allowed`} {...props}>
      {loading ? (
        <span className="inline-flex items-center justify-center gap-2">
          <span className="h-4 w-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
          {loadingText}
        </span>
      ) : children}
    </button>
  )
}
