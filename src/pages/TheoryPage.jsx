import {
  ArrowRight,
  Clock3,
  Database,
  HardDrive,
  Layers,
  Link2,
  MemoryStick,
  Server,
} from 'lucide-react'

const useCases = [
  'Browser resource caching',
  'API response memoization',
  'Database page buffering',
  'CDN edge object retention',
]

const flowSteps = [
  'Put/Get key',
  'Move key to most-recent node',
  'Capacity exceeded',
  'Evict least-recent node',
]

function TheoryPage() {
  return (
    <section className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
          <MemoryStick size={14} />
          Educational Engineering Notes
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          LRU Cache Theory
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
          Learn why Least Recently Used caching remains one of the most practical strategies
          for keeping fast-access memory relevant under strict capacity constraints.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">What is a cache?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            A cache is a small, high-speed storage layer placed in front of a slower data
            source. It stores recently or frequently accessed values so repeated requests can
            be served quickly without recomputing or re-fetching data.
          </p>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            Goal: reduce latency and backend load while maintaining acceptable memory usage.
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">What is LRU?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            LRU stands for Least Recently Used. When capacity is full and a new entry must be
            inserted, the item that has gone unused for the longest time is evicted first.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            <Clock3 size={14} />
            Recency is used as the eviction signal
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-900">Why LRU is used</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Workloads often show temporal locality: recently accessed data is likely to be
            accessed again soon. LRU leverages this pattern, making it a reliable default for
            many production systems with minimal tuning effort.
          </p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              Predictable behavior
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              Low implementation overhead
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              Works well for mixed read/write traffic
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              Strong real-world performance
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Real-world use cases</h3>
          <ul className="mt-4 space-y-2">
            {useCases.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700">
              Internal Data Structures
            </span>
          </div>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">HashMap + Doubly Linked List</h3>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Database size={16} />
                HashMap
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Provides direct key lookup to node references in constant time.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Link2 size={16} />
                Doubly Linked List
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Maintains usage order, enabling constant-time move-to-front and tail eviction.
              </p>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">How eviction works</h3>
          <p className="mt-2 text-sm text-slate-600">
            The tail of the linked list always represents the least recently used entry.
          </p>
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700">
              {flowSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-1">
                    {step}
                  </span>
                  {index < flowSteps.length - 1 && <ArrowRight size={14} className="text-slate-400" />}
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Time Complexity</h3>
        <p className="mt-2 text-sm text-slate-600">
          Using a coordinated map + list design keeps each core operation constant time.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <HardDrive size={15} />
              Get(key)
            </p>
            <p className="mt-2 text-xl font-semibold text-slate-900">O(1)</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Server size={15} />
              Put(key, value)
            </p>
            <p className="mt-2 text-xl font-semibold text-slate-900">O(1)</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Layers size={15} />
              Evict LRU
            </p>
            <p className="mt-2 text-xl font-semibold text-slate-900">O(1)</p>
          </div>
        </div>
      </article>
    </section>
  )
}

export default TheoryPage
