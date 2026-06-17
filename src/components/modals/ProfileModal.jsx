import { useState, useEffect } from 'react'
import { Dialog, DialogContent, Box, Typography, TextField, Button, Divider } from '@mui/material'
import useStore from '../../store/useStore.js'

export default function ProfileModal({ open, onClose, showToast }) {
  const { quitDate, cigsPerDay, costPerCig, name, update } = useStore()
  const [form, setForm] = useState({ quitDate: '', cpd: '', cost: '', name: '' })

  useEffect(() => {
    if (open) setForm({
      quitDate: quitDate ? quitDate.split('T')[0] : '',
      cpd: cigsPerDay, cost: costPerCig, name,
    })
  }, [open])

  function save() {
    if (!form.quitDate) { showToast('Please set a quit date'); return }
    const cpd = parseFloat(form.cpd)
    const cost = parseFloat(form.cost)
    if (!cpd || cpd < 1) { showToast('Enter cigarettes per day'); return }
    if (!cost || cost < 0.5) { showToast('Enter cost per cigarette'); return }
    update({
      quitDate: new Date(form.quitDate).toISOString(),
      cigsPerDay: cpd, costPerCig: cost, name: form.name.trim(),
    })
    showToast('Saved')
    onClose()
  }

  const field = (label, key, type = 'text', extra = {}) => (
    <TextField
      fullWidth label={label} type={type}
      value={form[key]}
      onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
      variant="outlined" size="small"
      sx={{ mb: 1.75 }}
      InputLabelProps={type === 'date' ? { shrink: true } : {}}
      {...extra}
    />
  )

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogContent sx={{ p: '20px 16px 28px' }}>
        <Box sx={{ width: 36, height: 3, bgcolor: 'rgba(255,255,255,0.13)', borderRadius: 2, mx: 'auto', mb: 2.5 }} />
        <Typography sx={{ fontSize: 17, fontWeight: 600, mb: 0.5 }}>Quit details</Typography>
        <Typography sx={{ fontSize: 13, color: '#888', mb: 2.5 }}>This drives all your stats.</Typography>
        {field('Quit date', 'quitDate', 'date')}
        {field('Cigarettes per day before quitting', 'cpd', 'number', { inputProps: { min: 1, max: 60 } })}
        {field('Cost per cigarette (₹)', 'cost', 'number', { inputProps: { min: 0.5, step: 0.5 } })}
        {field('Your name (optional, for tips)', 'name')}
        <Button variant="contained" fullWidth onClick={save} sx={{ mt: 0.5 }}>Save</Button>
      </DialogContent>
    </Dialog>
  )
}