import { Sparkles } from 'lucide-react'
import PanelCard from './PanelCard'

function ExplanationPanel({ message }) {
  return (
    <PanelCard title="Explanation Panel" badge="Last Operation">
      <div className="rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 shadow-sm transition-all duration-200 hover:border-slate-300">
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-slate-500">
          <Sparkles size={14} />
          Human-friendly Summary
        </p>
        <p className="mt-2 border-l-2 border-slate-200 pl-3 text-sm leading-6 text-slate-700">{message}</p>
      </div>
    </PanelCard>
  )
}

export default ExplanationPanel
