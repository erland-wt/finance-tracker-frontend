type EventName = 'transaction-changed'
type EventCallback = () => void

type Payload = {
  event: EventName
  ts: number
  sourceId: string
}

class EventEmitter {
  private events = new Map<EventName, Set<EventCallback>>()
  private bc?: BroadcastChannel
  private sourceId = String(Math.random()).slice(2)

  constructor() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      this.bc = new BroadcastChannel('finance-tracker')
      this.bc.onmessage = (ev) => this.handleRemote(ev.data as Payload)
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key === '__ft_event' && e.newValue) {
          try {
            const payload = JSON.parse(e.newValue) as Payload
            this.handleRemote(payload)
          } catch {
            // ignore
          }
        }
      })
    }
  }

  private handleRemote(payload: Payload) {
    if (!payload || payload.sourceId === this.sourceId) return
    const cbs = this.events.get(payload.event)
    if (!cbs) return
    for (const cb of Array.from(cbs)) {
      try {
        cb()
      } catch (err) {
        console.error('Event listener error', err)
      }
    }
  }

  on(event: EventName, callback: EventCallback) {
    if (!this.events.has(event)) this.events.set(event, new Set())
    this.events.get(event)!.add(callback)
    return () => this.off(event, callback)
  }

  off(event: EventName, callback: EventCallback) {
    this.events.get(event)?.delete(callback)
  }

  emit(event: EventName) {
    // call local listeners first
    const cbs = this.events.get(event)
    if (cbs) for (const cb of Array.from(cbs)) cb()

    const payload: Payload = { event, ts: Date.now(), sourceId: this.sourceId }

    // broadcast to other tabs
    try {
      if (this.bc) this.bc.postMessage(payload)
    } catch {
      /* ignore */
    }

    try {
      // write to localStorage to trigger storage event in other tabs (fallback)
      localStorage.setItem('__ft_event', JSON.stringify(payload))
    } catch {
      /* ignore */
    }
  }

  clear(event: EventName) {
    this.events.delete(event)
  }
}

export const dashboardEmitter = new EventEmitter()