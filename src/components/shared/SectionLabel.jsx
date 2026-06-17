import { Typography } from '@mui/material'

export default function SectionLabel({ children, sx }) {
    return (
        <Typography sx={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'text.disabled',
            mt: 2.5,
            mb: 1.25,
            '&:first-of-type': { mt: 0.5 },
            ...sx,
        }}>
            {children}
        </Typography>
    )
}