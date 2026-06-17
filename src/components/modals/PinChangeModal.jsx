import { useState } from 'react'
import { Dialog, DialogContent, Box, Typography, TextField, Button } from '@mui/material'
import useStore from '../../store/useStore.js'

export default function PinChangeModal({ open, onClose, showToast }) {
  const { pin, update } = useStore()
  const [form, setForm] = useState({ cur: '', next: '', confirm: '' })
  const [err, setErr] = useState('')

  function save() {
    setErr('')
    if (form.cur !== pin) { setErr('Current PIN is incorrect'); return }
    if (form.next.length !== 4 || !/^\d{4}$/.test(form.next)) { setErr('New PIN must be 4 digits'); return }
    if (form.next !== form.confirm) { setErr('New PINs do not match'); return }
    update({ pin: form.next })
    setForm({ cur: '', next: '', confirm: '' })
    showToast('PIN updated')
    onClose()
  }

  const pf = (label, key) => (
    <TextField fullWidth label={label} type="password" value={form[key]}
      onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
      variant="outlined" size="small" sx={{ mb: 1.75 }}
      inputProps={{ maxLength: 4, inputMode: 'numeric' }} />
  )

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogContent sx={{ p: '20px 16px 28px' }}>
        <Box sx={{ width: 36, height: 3, bgcolor: 'rgba(255,255,255,0.13)', borderRadius: 2, mx: 'auto', mb: 2.5 }} />
        <Typography sx={{ fontSize: 17, fontWeight: 600, mb: 0.5 }}>Change PIN</Typography>
        <Typography sx={{ fontSize: 13, color: '#888', mb: 2.5 }}>Set a new 4-digit PIN to lock the app.</Typography>
        {pf('Current PIN', 'cur')}
        {pf('New PIN', 'next')}
        {pf('Confirm new PIN', 'confirm')}
        {err && <Typography sx={{ fontSize: 12, color: '#ef4444', mb: 1.5, minHeight: 18 }}>{err}</Typography>}
        <Button variant="contained" fullWidth onClick={save}>Update PIN</Button>
      </DialogContent>
    </Dialog>
  )
}