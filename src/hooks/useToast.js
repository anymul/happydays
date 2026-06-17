import { useState, useCallback } from 'react'

export default function useToast() {
  const [toast, setToast] = useState({ open: false, msg: '' })
  const showToast = useCallback((msg) => setToast({ open: true, msg }), [])
  const closeToast = useCallback(() => setToast(t => ({ ...t, open: false })), [])
  return { toast, showToast, closeToast }
}