import { useState, useEffect } from 'react'
import { Dialog, DialogContent, Box, Typography, TextField, Button } from '@mui/material'
import useStore from '../../store/useStore.js'

export default function ApiKeyModal({ open, onClose, showToast }) {
  const { apiKey, update } = useStore()
  const [val, setVal] = useState('')

  useEffect(() => { if (open) setVal(apiKey) }, [open])

  function save() {
    update({ apiKey: val.trim() })
    showToast(val.trim() ? 'Key saved — insights enabled' : 'Key removed')
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogContent sx={{ p: '20px 16px 28px' }}>
        <Box sx={{ width: 36, height: 3, bgcolor: 'rgba(255,255,255,0.13)', borderRadius: 2, mx: 'auto', mb: 2.5 }} />
        <Typography sx={{ fontSize: 17, fontWeight: 600, mb: 0.5 }}>OpenAI API key</Typography>
        <Typography sx={{ fontSize: 13, color: '#888', mb: 2.5 }}>
          Used for daily personalised insights. Stored only on your device, never sent anywhere else.
        </Typography>
        <TextField fullWidth label="API key" type="password" value={val}
          onChange={e => setVal(e.target.value)}
          variant="outlined" size="small" sx={{ mb: 1 }}
          placeholder="sk-..." autoComplete="off" />
        <Typography sx={{ fontSize: 12, color: '#4a4a4a', mb: 2.5, lineHeight: 1.5 }}>
          Get a key at platform.openai.com → API keys. GPT-4o mini is used to keep costs minimal.
        </Typography>
        <Button variant="contained" fullWidth onClick={save} sx={{ mb: 1 }}>Save key</Button>
        {apiKey && (
          <Button fullWidth onClick={() => { update({ apiKey: '' }); showToast('Key removed'); onClose() }}
            sx={{ color: '#888', border: '0.5px solid rgba(255,255,255,0.1)', borderRadius: '14px', height: 48 }}>
            Remove key
          </Button>
        )}
      </DialogContent>
    </Dialog>
  )
}