import { Box, Typography } from '@mui/material'

export default function EmptyState({ message = 'Nothing here yet' }) {
    return (
        <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body2" sx={{ color: 'text.disabled' }}>{message}</Typography>
        </Box>
    )
}