import { CheckCircle2, RotateCcw, X } from 'lucide-react'

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-[#35312B] bg-[#191815] px-4 py-3 text-xs font-medium text-[#FAF8F4] shadow-xl dark:border-[#3E3A35] dark:bg-[#24221E]"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#45C496]" />
      <span>{toast.message}</span>

      {toast.onUndo && (
        <button
          type="button"
          onClick={() => {
            toast.onUndo()
            onDismiss()
          }}
          className="inline-flex items-center gap-1 rounded-lg bg-white/12 px-2.5 py-1 text-xs font-semibold text-[#6CE0B3] transition hover:bg-white/20"
        >
          <RotateCcw className="h-3 w-3" />
          Undo
        </button>
      )}

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="rounded-md p-0.5 text-[#A39C91] hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
