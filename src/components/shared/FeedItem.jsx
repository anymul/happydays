import { Box, Typography, Chip } from '@mui/material'
import SmokingRoomsIcon from '@mui/icons-material/SmokingRooms'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
export default function FeedItem({ entry }) {
    const t = new Date(entry.time)
    const hm = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`
    const isSmoked = entry.type === 'cig'

    return (
        <Box sx={{
            display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5,
            borderBottom: '1px solid', borderColor: 'divider',
            '&:last-child': { borderBottom: 'none' },
        }}>
            {/* Icon */}
            <Box sx={{ color: isSmoked ? 'error.main' : 'success.main', lineHeight: 0 }}>
                {isSmoked
                    ? <SmokingRoomsIcon sx={{ fontSize: 18 }} />
                    : <CheckCircleOutlineIcon sx={{ fontSize: 18 }} />
                }
            </Box>

            {/* Text */}
            <Box sx={{ flex: 1 }}>
                <Typography variant="body2" sx={{ color: 'text.primary' }}>
                    {isSmoked ? entry.trigger : `Resisted — ${entry.method?.toLowerCase()}`}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.disabled', mt: '2px', display: 'block' }}>
                    {hm}
                </Typography>
            </Box>

            {/* Badge */}
            <Chip
                label={isSmoked ? 'smoked' : 'skipped'}
                size="small"
                sx={{
                    fontSize: 11, fontWeight: 500, height: 22,
                    bgcolor: isSmoked ? 'error.light' : 'success.light',
                    color: isSmoked ? 'error.dark' : 'success.dark',
                    border: '1px solid',
                    borderColor: isSmoked ? 'error.light' : 'success.light',
                    borderRadius: '99px',
                }}
            />
        </Box>
    )
}