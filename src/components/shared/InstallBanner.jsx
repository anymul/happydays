import { Box, Typography, Button, IconButton } from '@mui/material'
import CloseIcon        from '@mui/icons-material/Close'
import DownloadIcon     from '@mui/icons-material/DownloadOutlined'
import useInstallPrompt from '../../hooks/useInstallPrompt.js'
import { useState } from 'react'

export default function InstallBanner() {
  const { isInstallable, isInstalled, promptInstall } = useInstallPrompt()
  const [dismissed, setDismissed] = useState(false)

  // Hide if: already installed, not installable, or user dismissed
  if (isInstalled || !isInstallable || dismissed) return null

  return (
    <Box sx={{
      position: 'fixed', bottom: 72, left: '50%',
      transform: 'translateX(-50%)',
      width: 'calc(100% - 32px)', maxWidth: 398,
      bgcolor: 'background.paper',
      border: '1px solid', borderColor: 'divider',
      borderRadius: 3, p: '12px 14px',
      display: 'flex', alignItems: 'center', gap: 1.5,
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      zIndex: 1400,
      animation: 'slideUp 0.3s ease',
      '@keyframes slideUp': {
        from: { opacity: 0, transform: 'translateX(-50%) translateY(16px)' },
        to:   { opacity: 1, transform: 'translateX(-50%) translateY(0)' },
      },
    }}>
      {/* App icon */}
      <Box sx={{
        width: 40, height: 40, borderRadius: '10px',
        bgcolor: '#1a1a1f', flexShrink: 0, overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img src="/icons/icon-72.png" alt="Days" width={40} height={40} />
      </Box>

      {/* Text */}
      <Box sx={{ flex: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
          Install Days
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Add to home screen for offline access
        </Typography>
      </Box>

      {/* Install button */}
      <Button
        size="small"
        onClick={promptInstall}
        startIcon={<DownloadIcon sx={{ fontSize: 15 }} />}
        sx={{
          bgcolor: 'primary.main', color: 'primary.contrastText',
          borderRadius: '99px', px: 1.5, py: 0.5,
          fontSize: 12, fontWeight: 600, flexShrink: 0,
          '&:hover': { bgcolor: 'primary.dark' },
        }}
      >
        Install
      </Button>

      {/* Dismiss */}
      <IconButton
        size="small"
        onClick={() => setDismissed(true)}
        sx={{ color: 'text.disabled', p: 0.5, flexShrink: 0 }}
      >
        <CloseIcon sx={{ fontSize: 16 }} />
      </IconButton>
    </Box>
  )
}