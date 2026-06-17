import { Box } from '@mui/material'

export default function PinDots({ length, error }) {
    return (
        <Box sx={{ display: 'flex', gap: '14px', my: 1 }}>
            {[0, 1, 2, 3].map(i => (
                <Box key={i} sx={{
                    width: 14, height: 14, borderRadius: '50%',
                    border: '1.5px solid',
                    borderColor: error ? 'error.main' : i < length ? 'primary.main' : 'divider',
                    bgcolor: error ? 'error.main' : i < length ? 'primary.main' : 'transparent',
                    transition: 'background-color 0.15s, border-color 0.15s',
                }} />
            ))}
        </Box>
    )
}