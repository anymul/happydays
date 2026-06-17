import { Box, Typography } from '@mui/material'

export default function ProgressRow({ label, pct, color = 'primary.main' }) {
  return (
    <Box sx={{ mb: 1.25 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: '5px' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
        <Typography variant="caption" sx={{ color: 'text.disabled' }}>{Math.round(pct)}%</Typography>
      </Box>
      <Box sx={{ height: 4, bgcolor: 'action.hover', borderRadius: 2, overflow: 'hidden' }}>
        <Box sx={{
          height: '100%',
          width: `${pct}%`,
          bgcolor: color,
          borderRadius: 2,
          transition: 'width 1s ease',
        }} />
      </Box>
    </Box>
  )
}