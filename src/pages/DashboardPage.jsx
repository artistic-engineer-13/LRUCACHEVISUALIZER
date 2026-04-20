import {
  ArrowRight,
  Database,
  Gauge,
  Layers,
  RotateCcw,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const metrics = [
  {
    label: 'Cache Capacity',
    value: '16',
    unit: 'slots',
    Icon: Database,
  },
  {
    label: 'Current Size',
    value: '0',
    unit: 'items',
    Icon: Layers,
  },
  {
    label: 'Total Operations',
    value: '0',
    unit: 'ops',
    Icon: Workflow,
  },
  {
    label: 'Hits / Misses',
    value: '0 / 0',
    unit: 'ratio 0%',
    Icon: Gauge,
  },
]

function DashboardPage() {
  return (
    <section className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              <Sparkles size={14} />
              Interactive Algorithm Workspace
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              LRU Cache Visualizer Dashboard
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Observe cache behavior in real time, inspect eviction flow, and build intuition
              around high-performance memory access patterns with a clean engineering view.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-right">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Session</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Fresh Start</p>
          </div>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">{item.label}</p>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                <item.Icon size={16} />
              </span>
            </div>
            <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-slate-500">{item.unit}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
              shadcn-style controls
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Jump into experimentation instantly or start from a clean cache state.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/visualizer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
            >
              Go to Visualizer
              <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <Sparkles size={16} />
              Load Sample Demo
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Reset Cache
            </button>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Complexity</h3>
          <p className="mt-2 text-sm text-slate-600">Hash map + doubly linked list design.</p>
          <dl className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <dt className="text-sm font-medium text-slate-700">Get</dt>
              <dd className="rounded-md bg-slate-900 px-2 py-1 text-xs font-semibold text-white">
                O(1)
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <dt className="text-sm font-medium text-slate-700">Put</dt>
              <dd className="rounded-md bg-slate-900 px-2 py-1 text-xs font-semibold text-white">
                O(1)
              </dd>
            </div>
          </dl>
        </article>
      </section>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">What is LRU Cache?</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Least Recently Used (LRU) cache evicts the entry that has not been accessed for the
          longest time. This strategy keeps hot data near the CPU while automatically pruning
          stale values. In production systems, it is commonly used for API response caching,
          database page buffering, and memory-sensitive workload optimization.
        </p>
      </article>
    </section>
  )
}

export default DashboardPage
