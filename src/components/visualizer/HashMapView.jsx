import PanelCard from './PanelCard'

function HashMapView({ rows, title = 'HashMap View', badge = 'Key -> Node Mapping' }) {
  return (
    <PanelCard title={title} badge={badge}>
      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-gradient-to-b from-slate-50 to-white p-5 text-sm text-slate-600">
          <p className="font-medium text-slate-700">No HashMap entries</p>
          <p className="mt-1 text-xs text-slate-500">
            Mappings will appear here once nodes are inserted into the cache.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.1em] text-slate-500">
              <tr>
                <th className="px-3 py-2 font-medium">Key</th>
                <th className="px-3 py-2 font-medium">Value</th>
                <th className="px-3 py-2 font-medium">Node Ref</th>
                <th className="px-3 py-2 font-medium">Position</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.key}
                  className="border-t border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-50/80"
                >
                  <td className="px-3 py-2 font-medium text-slate-900">{row.key}</td>
                  <td className="px-3 py-2">{row.value}</td>
                  <td className="px-3 py-2">{row.nodeRef}</td>
                  <td className="px-3 py-2">
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600">
                      {row.position}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PanelCard>
  )
}

export default HashMapView
