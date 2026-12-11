import { useEffect, useState } from 'react'
import { initialStock, simulateStockTick, type StockEvent, type StockSnapshot, applyStockEvent } from '../data/stock'
import type { CatalogProduct } from '../data/catalog'

export function useLiveStock(products: CatalogProduct[]) {
  const [stock, setStock] = useState<StockSnapshot[]>([])
  const [updates, setUpdates] = useState(0)
  const [connection, setConnection] = useState<'demo' | 'connecting' | 'live' | 'offline'>('demo')

  useEffect(() => {
    if (!products.length) return
    setStock(initialStock(products))
    setUpdates(0)
    const eventsUrl = import.meta.env.VITE_STOCK_EVENTS_URL as string | undefined
    if (eventsUrl && 'EventSource' in window) {
      setConnection('connecting')
      const stream = new EventSource(eventsUrl)
      stream.onopen = () => setConnection('live')
      stream.onerror = () => setConnection('offline')
      stream.onmessage = (message) => {
        try {
          const event = JSON.parse(message.data) as StockEvent
          if (!Number.isFinite(event.productId)) return
          setStock((current) => applyStockEvent(current, event))
          setUpdates((current) => current + 1)
        } catch { /* Ignore malformed events from an untrusted stream. */ }
      }
      return () => stream.close()
    }

    setConnection('demo')
    const interval = window.setInterval(() => {
      if (products.length) setUpdates((count) => count + 1)
      setStock((current) => {
        return simulateStockTick(current, products)
      })
    }, 6500)
    return () => window.clearInterval(interval)
  }, [products])

  return { stock, connection, updates }
}
