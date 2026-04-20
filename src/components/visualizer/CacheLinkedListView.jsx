import { ArrowRight } from 'lucide-react'
import PanelCard from './PanelCard'
import CacheNodeCard from './CacheNodeCard'

function CacheLinkedListView({ nodes, title = 'Cache Visualization', badge = 'Doubly Linked List' }) {
  return (
    <PanelCard title={title} badge={badge} className="xl:col-span-2">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
            Head: Most Recently Used
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
            Tail: Least Recently Used
          </span>
        </div>

        {nodes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-gradient-to-b from-slate-50 to-white p-8 text-center text-sm text-slate-600">
            <p className="text-sm font-medium text-slate-700">No cache nodes yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Use PUT to insert a key-value pair and watch recency order emerge.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex min-w-full items-center gap-2">
              {nodes.map((node, index) => (
                <div key={node.key} className="inline-flex items-center gap-2">
                  <CacheNodeCard
                    node={node}
                    index={index}
                    isHead={index === 0}
                    isTail={index === nodes.length - 1}
                  />
                  {index < nodes.length - 1 ? (
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 shadow-sm transition-colors duration-200 hover:bg-slate-100">
                      <ArrowRight size={14} />
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PanelCard>
  )
}

export default CacheLinkedListView
