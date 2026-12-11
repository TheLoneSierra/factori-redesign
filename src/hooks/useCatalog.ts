import { useEffect, useState } from 'react'
import { fetchCatalog, type CatalogProduct } from '../data/catalog'

export function useCatalog() {
  const [products, setProducts] = useState<CatalogProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchCatalog(controller.signal)
      .then(setProducts)
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return
        setError(cause instanceof Error ? cause.message : 'The demo catalog could not be reached.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  return { products, loading, error }
}
