import { Box, Typography, Button } from '@mui/material'
import { useRegisterSW } from 'virtual:pwa-register/react'

export default function UpdateBanner() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh) return null

  return (
    <Box sx={{
      position: 'fixed', top: 0, left: '50%',
      transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430,
      bgcolor: 'primary.main', color: 'primary.contrastText',
      px: 2, py: 1.5, zIndex: 1500,
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', gap: 2,
    }}>
      <Typography variant="caption" sx={{ fontWeight: 500 }}>
        New version available
      </Typography>
      <Button
        size="small"
        onClick={() => updateServiceWorker(true)}
        sx={{
          color: 'inherit', border: '1px solid rgba(255,255,255,0.4)',
          borderRadius: '99px', px: 1.5, fontSize: 11, fontWeight: 700,
          flexShrink: 0,
        }}
      >
        Update now
      </Button>
    </Box>
  )
}