const NAMESPACE = 'progress'

function hasNativeStorage() {
  return typeof window !== 'undefined' && window.storage && typeof window.storage.get === 'function'
}

export async function getProgress(productId) {
  const key = `${NAMESPACE}:${productId}`
  if (hasNativeStorage()) {
    try {
      const value = await window.storage.get(key)
      return value ?? null
    } catch {
      return null
    }
  }
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export async function setProgress(productId, data) {
  const key = `${NAMESPACE}:${productId}`
  if (hasNativeStorage()) {
    try {
      await window.storage.set(key, data, { shared: false })
      return
    } catch {
      // fall through to localStorage
    }
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // storage unavailable or full — progress just won't persist
  }
}

export async function clearProgress(productId) {
  const key = `${NAMESPACE}:${productId}`
  if (hasNativeStorage()) {
    try {
      await window.storage.delete(key)
      return
    } catch {
      // fall through to localStorage
    }
  }
  try {
    window.localStorage.removeItem(key)
  } catch {
    // ignore
  }
}
