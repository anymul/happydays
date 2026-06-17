import { useState, useEffect } from 'react'
import { Dialog, DialogContent, Box, Typography, TextField, Button } from '@mui/material'
import useStore from '../../store/useStore.js'

export default function NotifTimeModal({ open, onClose, showToast }) {
  const { morningTime, eveningTime, update } = useStore()
  const [form, setForm] = useState({ morning: '08:00', evening: '21:00' })

  useEffect(() => { if (open) setForm({ morning: morningTime, evening: eveningTime }) }, [open])

  function save() {
    update({ morningTime: form.morning, eveningTime: form.evening })
    showToast('Reminder times saved')
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogContent sx={{ p: '20px 16px 28px' }}>
        <Box sx={{ width: 36, height: 3, bgcolor: 'rgba(255,255,255,0.13)', borderRadius: 2, mx: 'auto', mb: 2.5 }} />
        <Typography sx={{ fontSize: 17, fontWeight: 600, mb: 0.5 }}>Reminder time</Typography>
        <Typography sx={{ fontSize: 13, color: '#888', mb: 2.5 }}>When should we check in with you?</Typography>
        <TextField fullWidth label="Morning reminder" type="time" value={form.morning}
          onChange={e => setForm(p => ({ ...p, morning: e.target.value }))}
          variant="outlined" size="small" sx={{ mb: 1.75 }}
          InputLabelProps={{ shrink: true }} />
        <TextField fullWidth label="Evening reminder" type="time" value={form.evening}
          onChange={e => setForm(p => ({ ...p, evening: e.target.value }))}
          variant="outlined" size="small" sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }} />
        <Button variant="contained" fullWidth onClick={save}>Save</Button>
      </DialogContent>
    </Dialog>
  )
}