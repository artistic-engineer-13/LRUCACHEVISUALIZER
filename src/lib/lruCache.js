class Node {
  constructor(key, value, refId) {
    this.key = key
    this.value = value
    this.refId = refId
    this.prev = null
    this.next = null
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = new Node('__HEAD__', null, 'HEAD')
    this.tail = new Node('__TAIL__', null, 'TAIL')
    this.head.next = this.tail
    this.tail.prev = this.head
    this.length = 0
  }

  addToHead(node) {
    node.next = this.head.next
    node.prev = this.head
    this.head.next.prev = node
    this.head.next = node
    this.length += 1
  }

  removeNode(node) {
    if (!node || !node.prev || !node.next) {
      return
    }

    node.prev.next = node.next
    node.next.prev = node.prev
    node.prev = null
    node.next = null
    this.length -= 1
  }

  moveToHead(node) {
    this.removeNode(node)
    this.addToHead(node)
  }

  removeTail() {
    if (this.length === 0) {
      return null
    }

    const node = this.tail.prev
    this.removeNode(node)
    return node
  }

  clear() {
    this.head.next = this.tail
    this.tail.prev = this.head
    this.length = 0
  }

  toArray() {
    const nodes = []
    let cursor = this.head.next

    while (cursor !== this.tail) {
      nodes.push(cursor)
      cursor = cursor.next
    }

    return nodes
  }
}

class LRUCache {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error('LRUCache capacity must be a positive integer.')
    }

    this.capacity = capacity
    this.map = new Map()
    this.list = new DoublyLinkedList()
    this.nodeCounter = 0
    this.stats = {
      gets: 0,
      puts: 0,
      hits: 0,
      misses: 0,
      evictions: 0,
    }
  }

  get(key) {
    this.stats.gets += 1

    if (!this.map.has(key)) {
      this.stats.misses += 1
      return undefined
    }

    const node = this.map.get(key)
    this.list.moveToHead(node)
    this.stats.hits += 1
    return node.value
  }

  put(key, value) {
    this.stats.puts += 1

    if (this.map.has(key)) {
      const node = this.map.get(key)
      node.value = value
      this.list.moveToHead(node)
      return {
        action: 'update',
        evictedKey: null,
      }
    }

    const node = new Node(key, value, `Node-${++this.nodeCounter}`)
    this.list.addToHead(node)
    this.map.set(key, node)

    if (this.map.size > this.capacity) {
      const evicted = this.list.removeTail()
      this.map.delete(evicted.key)
      this.stats.evictions += 1
      return {
        action: 'insert',
        evictedKey: evicted.key,
      }
    }

    return {
      action: 'insert',
      evictedKey: null,
    }
  }

  setCapacity(nextCapacity) {
    if (!Number.isInteger(nextCapacity) || nextCapacity <= 0) {
      throw new Error('Capacity must be a positive integer.')
    }

    this.capacity = nextCapacity
    const evictedKeys = []

    while (this.map.size > this.capacity) {
      const evicted = this.list.removeTail()
      this.map.delete(evicted.key)
      this.stats.evictions += 1
      evictedKeys.push(evicted.key)
    }

    return evictedKeys
  }

  clear() {
    this.map.clear()
    this.list.clear()
    this.stats = {
      gets: 0,
      puts: 0,
      hits: 0,
      misses: 0,
      evictions: 0,
    }
  }

  getCacheState() {
    const nodes = this.list.toArray()

    return nodes.map((node, index) => ({
      key: String(node.key),
      value: String(node.value),
      nodeRef: node.refId,
      index,
      isHead: index === 0,
      isTail: index === nodes.length - 1,
    }))
  }

  getMapState() {
    const cacheState = this.getCacheState()

    return cacheState.map((entry) => ({
      key: entry.key,
      value: entry.value,
      nodeRef: entry.nodeRef,
    }))
  }

  getStats() {
    const totalOperations = this.stats.gets + this.stats.puts
    const denominator = this.stats.hits + this.stats.misses
    const hitRate = denominator === 0 ? 0 : Math.round((this.stats.hits / denominator) * 100)

    return {
      capacity: this.capacity,
      size: this.map.size,
      totalOperations,
      ...this.stats,
      hitRate,
    }
  }
}

export { Node, DoublyLinkedList, LRUCache }
