function PanelCard({ title, badge, children, className = '' }) {
  return (
    <section
      className={[
        'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200',
        'hover:border-slate-300 hover:shadow-md',
        className,
      ].join(' ')}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h3>
        {badge ? (
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-600 shadow-sm transition-colors duration-200">
            {badge}
          </span>
        ) : null}
      </div>
      {children}
    </section>
  )
}

export default PanelCard
