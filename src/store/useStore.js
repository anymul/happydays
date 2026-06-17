import { create } from 'zustand'
import { DEFAULT_STATE } from '../types/constants.js'

const LS_KEY = 'days_state'

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    return { ...DEFAULT_STATE, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULT_STATE }
  }
}

function persist(state) {
  try {
    const { update, addLog, resetData, exportData, ...toSave } = state
    localStorage.setItem(LS_KEY, JSON.stringify(toSave))
  } catch {}
}

const useStore = create((set, get) => ({
  ...loadState(),

  update(patch) {
    set(prev => {
      const next = { ...prev, ...patch }
      persist(next)
      return next
    })
  },

  addLog(entry) {
    set(prev => {
      const log = [...prev.log, { ...entry, time: new Date().toISOString() }]
      const next = { ...prev, log }
      persist(next)
      return next
    })
  },

  resetData() {
    const fresh = { ...DEFAULT_STATE }
    localStorage.removeItem(LS_KEY)
    set({ ...fresh })
  },

  exportData() {
    const state = get()
    const { update, addLog, resetData, exportData, ...data } = state
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `days-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
  },
}))

export default useStore