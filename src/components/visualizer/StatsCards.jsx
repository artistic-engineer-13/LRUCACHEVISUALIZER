function StatsCards({ stats }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md"
        >
          <p className="text-xs uppercase tracking-[0.12em] text-slate-500">{stat.label}</p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-slate-900">{stat.value}</p>
        </article>
      ))}
    </div>
  )
}

export default StatsCards
