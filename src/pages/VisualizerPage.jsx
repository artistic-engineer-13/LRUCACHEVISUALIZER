import { useMemo, useState } from 'react'
import {
  CacheLinkedListView,
  ControlsPanel,
  ExplanationPanel,
  HashMapView,
  OperationHistory,
  StatsCards,
} from '../components/visualizer'
import { useLruSimulator } from '../hooks/useLruSimulator'

function VisualizerPage() {
  const { sim, mapRows, hitRate, put, get, reset, loadSample, updateCapacity } = useLruSimulator()

  const [capacityInput, setCapacityInput] = useState(String(sim.capacity))
  const [keyInput, setKeyInput] = useState('')
  const [valueInput, setValueInput] = useState('')

  const headlineStats = useMemo(
    () => [
      { label: 'Capacity', value: sim.capacity },
      { label: 'Current Size', value: sim.nodes.length },
      { label: 'Total Operations', value: sim.totalOperations },
      { label: 'Hit Rate', value: `${hitRate}%` },
    ],
    [hitRate, sim.capacity, sim.nodes.length, sim.totalOperations],
  )

  const handleCapacityChange = (nextValue) => {
    setCapacityInput(nextValue)
  }

  const handleCapacityCommit = () => {
    const appliedCapacity = updateCapacity(capacityInput)
    setCapacityInput(String(appliedCapacity))
  }

  const handlePut = () => {
    put(keyInput, valueInput)
    setValueInput('')
  }

  const handleGet = () => {
    get(keyInput)
  }

  const handleReset = () => {
    reset()
    setKeyInput('')
    setValueInput('')
  }

  const handleLoadSample = () => {
    loadSample()
    setCapacityInput('5')
  }

  const canPut = keyInput.trim().length > 0 && valueInput.trim().length > 0
  const canGet = keyInput.trim().length > 0

  return (
    <section className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-200 hover:shadow-md">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">LRU Visualizer</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Explore cache recency mechanics with a live doubly linked list view, HashMap
              mapping, operation timeline, and operation-by-operation explanations.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Engine synced
          </div>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600">
          <span className="font-medium text-slate-700">Last event:</span>
          {sim.history[0]?.text ?? 'No operations yet'}
        </div>

        <div className="mt-5">
          <StatsCards stats={headlineStats} />
        </div>
      </header>

      <ControlsPanel
        capacity={capacityInput}
        onCapacityChange={handleCapacityChange}
        onCapacityCommit={handleCapacityCommit}
        keyInput={keyInput}
        onKeyInputChange={setKeyInput}
        valueInput={valueInput}
        onValueInputChange={setValueInput}
        onPut={handlePut}
        onGet={handleGet}
        onReset={handleReset}
        onLoadSample={handleLoadSample}
        canPut={canPut}
        canGet={canGet}
      />

      <div className="grid gap-5 xl:grid-cols-3">
        <CacheLinkedListView nodes={sim.nodes} />
        <HashMapView rows={mapRows} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <OperationHistory history={sim.history} />
        <ExplanationPanel message={sim.explanation} />
      </div>
    </section>
  )
}

export default VisualizerPage
