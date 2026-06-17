import { useState, useEffect } from 'react'
import { Dialog, DialogContent, Box, Typography, TextField, Button } from '@mui/material'
import useStore from '../../store/useStore.js'

export default function GoalModal({ open, onClose, showToast }) {
  const { goalName, goalAmount, update } = useStore()
  const [form, setForm] = useState({ goalName: '', goalAmount: '' })

  useEffect(() => {
    if (open) setForm({ goalName, goalAmount })
  }, [open])

  function save() {
    const amt = parseFloat(form.goalAmount)
    if (!form.goalName.trim()) { showToast('Enter a goal name'); return }
    if (!amt || amt < 100) { showToast('Enter a target amount (min ₹100)'); return }
    update({ goalName: form.goalName.trim(), goalAmount: amt })
    showToast('Goal saved')
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogContent sx={{ p: '20px 16px 28px' }}>
        <Box sx={{ width: 36, height: 3, bgcolor: 'rgba(255,255,255,0.13)', borderRadius: 2, mx: 'auto', mb: 2.5 }} />
        <Typography sx={{ fontSize: 17, fontWeight: 600, mb: 0.5 }}>Money goal</Typography>
        <Typography sx={{ fontSize: 13, color: '#888', mb: 2.5 }}>What are you saving for?</Typography>
        <TextField fullWidth label="Goal name" value={form.goalName}
          onChange={e => setForm(p => ({ ...p, goalName: e.target.value }))}
          variant="outlined" size="small" sx={{ mb: 1.75 }}
          placeholder="e.g. New headphones" />
        <TextField fullWidth label="Target amount (₹)" type="number" value={form.goalAmount}
          onChange={e => setForm(p => ({ ...p, goalAmount: e.target.value }))}
          variant="outlined" size="small" sx={{ mb: 1.75 }}
          inputProps={{ min: 100 }} placeholder="e.g. 3500" />
        <Button variant="contained" fullWidth onClick={save}>Save</Button>
      </DialogContent>
    </Dialog>
  )
}