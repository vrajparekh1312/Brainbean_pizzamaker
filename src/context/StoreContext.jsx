import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { storeOrder, stores } from '../data/stores'

const STORAGE_KEY = 'tpm_selected_store'

const StoreContext = createContext(null)

function readInitialStore() {
  if (typeof window === 'undefined') return 'default'

  // Deep links such as ?store=petersham (used by the reference for ad campaigns)
  const params = new URLSearchParams(window.location.search)
  const fromUrl = (params.get('store') || params.get('location') || params.get('loc') || '')
    .trim()
    .toLowerCase()
  const match = storeOrder.find((key) => fromUrl && fromUrl.includes(key))
  if (match) return match

  const saved = window.localStorage.getItem(STORAGE_KEY)
  return storeOrder.includes(saved) ? saved : 'default'
}

/** Selected store lives in one place and drives the header pill, CTA and hero. */
export function StoreProvider({ children }) {
  const [selected, setSelected] = useState(readInitialStore)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, selected)
    } catch {
      /* storage can be unavailable (private mode) — selection still works in-session */
    }
  }, [selected])

  const selectStore = useCallback((key) => {
    setSelected(storeOrder.includes(key) ? key : 'default')
  }, [])

  const value = useMemo(
    () => ({ selected, store: stores[selected], selectStore }),
    [selected, selectStore],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside <StoreProvider>')
  return context
}
