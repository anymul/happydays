import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'

export default function AppShell({ children, activeTab }) {
    const scrollRef = useRef(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = 0
        }
    }, [activeTab])

    return (
        <Box sx={{
            maxWidth: 430,
            mx: 'auto',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
            bgcolor: 'background.default',
        }}>
           
            <Box
                ref={scrollRef}
                sx={{
                    flex: 1,
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    // Hide scrollbar but keep functionality
                    '&::-webkit-scrollbar': { display: 'none' },
                    msOverflowStyle: 'none',
                    scrollbarWidth: 'none',
                }}
            >
                {children}
            </Box>
        </Box>
    )
}