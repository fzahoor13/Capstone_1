import { useEffect, useState } from 'react'
import deskReset from '../data/desk-reset.json'
import parentReset from '../data/parent-reset.json'
import firstSteps from '../data/first-steps.json'
import ProductPicker from './components/ProductPicker'
import ChallengeView from './components/ChallengeView'
import { getProgress, setProgress, clearProgress } from './lib/storage'

const PRODUCTS = [deskReset, parentReset, firstSteps]

export default function App() {
  const [selectedId, setSelectedId] = useState(null)
  const [progressByProduct, setProgressByProduct] = useState({})
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function loadAll() {
      const entries = await Promise.all(
        PRODUCTS.map(async (product) => [product.id, (await getProgress(product.id)) ?? { completedDays: [], extraByDay: {} }])
      )
      if (!cancelled) {
        setProgressByProduct(Object.fromEntries(entries))
        setLoaded(true)
      }
    }
    loadAll()
    return () => {
      cancelled = true
    }
  }, [])

  const selectedProduct = PRODUCTS.find((product) => product.id === selectedId) ?? null

  function updateProgress(productId, updater) {
    setProgressByProduct((prev) => {
      const current = prev[productId] ?? { completedDays: [], extraByDay: {} }
      const next = updater(current)
      setProgress(productId, next)
      return { ...prev, [productId]: next }
    })
  }

  function handleToggleDay(day) {
    updateProgress(selectedId, (current) => {
      const has = current.completedDays.includes(day)
      const completedDays = has ? current.completedDays.filter((d) => d !== day) : [...current.completedDays, day].sort((a, b) => a - b)
      return { ...current, completedDays }
    })
  }

  function handleExtraChange(day, value) {
    updateProgress(selectedId, (current) => ({
      ...current,
      extraByDay: { ...current.extraByDay, [day]: value },
    }))
  }

  function handleReset() {
    clearProgress(selectedId)
    setProgressByProduct((prev) => ({ ...prev, [selectedId]: { completedDays: [], extraByDay: {} } }))
  }

  if (!loaded) {
    return <div className="min-h-screen bg-paper" />
  }

  if (!selectedProduct) {
    return (
      <div className="min-h-screen bg-paper">
        <ProductPicker products={PRODUCTS} progressByProduct={progressByProduct} onSelect={setSelectedId} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper">
      <ChallengeView
        product={selectedProduct}
        progress={progressByProduct[selectedId]}
        onToggleDay={handleToggleDay}
        onExtraChange={handleExtraChange}
        onReset={handleReset}
        onBack={() => setSelectedId(null)}
      />
    </div>
  )
}
