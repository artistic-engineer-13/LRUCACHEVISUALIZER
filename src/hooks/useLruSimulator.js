import { useMemo, useState } from 'react'
import { LRUCache } from '../lib/lruCache'

const INITIAL_CAPACITY = 4

const SAMPLE_CAPACITY = 5

function createHistoryItem(type, text) {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    text,
  }
}

function clampCapacity(value) {
  if (!Number.isFinite(value)) {
    return INITIAL_CAPACITY
  }

  return Math.min(25, Math.max(1, Math.floor(value)))
}

function snapshotFromCache(cache) {
  const stats = cache.getStats()
  const nodes = cache.getCacheState()

  return {
    capacity: stats.capacity,
    nodes,
    totalOperations: stats.totalOperations,
    hits: stats.hits,
    misses: stats.misses,
  }
}

export function useLruSimulator() {
  const [cache] = useState(() => new LRUCache(INITIAL_CAPACITY))

  const [sim, setSim] = useState({
    ...snapshotFromCache(cache),
    history: [createHistoryItem('INIT', 'Simulator initialized')],
    explanation:
      'Ready. Start with PUT or GET operations to see how recency updates the cache.',
  })

  const put = (rawKey, rawValue) => {
    const key = String(rawKey).trim()
    const value = String(rawValue).trim()

    if (!key || !value) {
      setSim((prev) => ({
        ...prev,
        explanation: 'PUT requires both key and value.',
      }))
      return
    }

    const result = cache.put(key, value)
    const baseSnapshot = snapshotFromCache(cache)

    setSim((prev) => {
      const putEvent = createHistoryItem(
        'PUT',
        result.action === 'update' ? `PUT(${key}, ${value}) update` : `PUT(${key}, ${value}) insert`,
      )
      const evictionEvent = result.evictedKey
        ? [createHistoryItem('EVICT', `EVICT(${result.evictedKey})`)]
        : []

      return {
        ...prev,
        ...baseSnapshot,
        history: [...evictionEvent, putEvent, ...prev.history].slice(0, 16),
        explanation: result.evictedKey
          ? `PUT(${key}, ${value}) inserted a new entry. Capacity was exceeded, so key ${result.evictedKey} was evicted from the LRU tail.`
          : `PUT(${key}, ${value}) moved key ${key} to the MRU position.`,
      }
    })
  }

  const get = (rawKey) => {
    const key = String(rawKey).trim()

    if (!key) {
      setSim((prev) => ({
        ...prev,
        explanation: 'GET requires a key.',
      }))
      return
    }

    const value = cache.get(key)
    const baseSnapshot = snapshotFromCache(cache)

    setSim((prev) => ({
      ...prev,
      ...baseSnapshot,
      history: [createHistoryItem('GET', `GET(${key})`), ...prev.history].slice(0, 16),
      explanation:
        value === undefined
          ? `GET(${key}) missed. Key ${key} is not in cache.`
          : `GET(${key}) hit. Key ${key} moved to the MRU head for faster future access.`,
    }))
  }

  const reset = () => {
    cache.clear()

    setSim((prev) => ({
      ...prev,
      ...snapshotFromCache(cache),
      history: [createHistoryItem('RESET', 'RESET cache state')],
      explanation: 'Cache reset complete. All entries and operation counters were cleared.',
    }))
  }

  const loadSample = () => {
    cache.clear()
    cache.setCapacity(SAMPLE_CAPACITY)

    cache.put('1', '10')
    cache.put('2', '20')
    cache.put('3', '30')
    cache.get('1')
    cache.put('4', '40')
    cache.get('2')
    cache.put('5', '50')
    cache.put('2', '22')

    setSim((prev) => ({
      ...prev,
      ...snapshotFromCache(cache),
      history: [
        createHistoryItem('PUT', 'PUT(2, 22)'),
        createHistoryItem('PUT', 'PUT(5, 50)'),
        createHistoryItem('GET', 'GET(2)'),
        createHistoryItem('EVICT', 'EVICT(3)'),
        ...prev.history,
      ].slice(0, 16),
      explanation:
        'Loaded sample demo state. The current order is MRU to LRU from left to right.',
    }))
  }

  const updateCapacity = (rawCapacity) => {
    const nextCapacity = clampCapacity(Number(rawCapacity))
    const currentCapacity = cache.getStats().capacity

    if (nextCapacity === currentCapacity) {
      return currentCapacity
    }

    const evictedKeys = cache.setCapacity(nextCapacity)

    setSim((prev) => {
      const capacityHistory = createHistoryItem('CAPACITY', `CAPACITY(${nextCapacity})`)
      const evictionHistory = evictedKeys.map((key) => createHistoryItem('EVICT', `EVICT(${key})`))

      return {
        ...prev,
        ...snapshotFromCache(cache),
        history: [capacityHistory, ...evictionHistory, ...prev.history].slice(0, 16),
        explanation:
          evictedKeys.length > 0
            ? `Capacity changed to ${nextCapacity}. ${evictedKeys.length} least-recently-used item(s) were evicted.`
            : `Capacity changed to ${nextCapacity}.`,
      }
    })

    return nextCapacity
  }

  const mapRows = useMemo(
    () =>
      sim.nodes.map((node, index) => ({
        key: node.key,
        value: node.value,
        nodeRef: node.nodeRef,
        position: index === 0 ? 'MRU' : index === sim.nodes.length - 1 ? 'LRU' : `#${index + 1}`,
      })),
    [sim.nodes],
  )

  const hitRate = useMemo(() => {
    const denominator = sim.hits + sim.misses
    if (!denominator) {
      return 0
    }

    return Math.round((sim.hits / denominator) * 100)
  }, [sim.hits, sim.misses])

  return {
    sim,
    mapRows,
    hitRate,
    put,
    get,
    reset,
    loadSample,
    updateCapacity,
  }
}
