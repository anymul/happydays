import { Box, Typography } from '@mui/material'

export default function StatCard({ label, value, sub }) {
    return (
        <Box sx={{
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            p: '14px',
            boxShadow: 1,
        }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: '5px' }}>
                {label}
            </Typography>
            <Typography sx={{ fontSize: 26, fontWeight: 700, color: 'text.primary', lineHeight: 1 }}>
                {value}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.disabled', mt: '3px', display: 'block' }}>
                {sub}
            </Typography>
        </Box>
    )
}