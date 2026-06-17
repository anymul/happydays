import { Box, Typography, Tooltip, useTheme } from '@mui/material'
import useStore from '../../store/useStore.js'
import SectionLabel from '../shared/SectionLabel.jsx'

const DAYS_LABEL = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function HistoryScreen() {
    const { log } = useStore()
    const theme = useTheme()

    // Heatmap — 5 intensity steps using primary palette
    const HM_COLORS = [
        theme.palette.action.hover,
        theme.palette.primary.light + '33',
        theme.palette.primary.light + '66',
        theme.palette.primary.light + '99',
        theme.palette.primary.light + 'cc',
        theme.palette.primary.main,
    ]

    const cells = []
    for (let i = 34; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const ds = d.toDateString()
        const count = log.filter(e => e.type === 'cig' && new Date(e.time).toDateString() === ds).length
        const ci = Math.min(Math.floor(count / 2), 5)
        const label = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
        cells.push({ ds, count, ci, label })
    }

    const triggerMap = {}
    log.filter(e => e.type === 'cig').forEach(e => {
        triggerMap[e.trigger] = (triggerMap[e.trigger] || 0) + 1
    })
    const total = Object.values(triggerMap).reduce((a, b) => a + b, 0) || 1
    const sorted = Object.entries(triggerMap).sort((a, b) => b[1] - a[1]).slice(0, 5)

    const cutoff = Date.now() - 7 * 86400000
    const weekCigs = log.filter(e => e.type === 'cig' && new Date(e.time).getTime() > cutoff).length
    const weekResist = log.filter(e => e.type === 'resist' && new Date(e.time).getTime() > cutoff).length
    const winRate = weekCigs + weekResist > 0
        ? Math.round(weekResist / (weekCigs + weekResist) * 100) : null

    return (
        <Box sx={{ p: '20px 16px', pb: 0 }}>
            <SectionLabel sx={{ mt: 0 }}>Past 5 weeks — cigarettes per day</SectionLabel>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: '3px', mb: '4px' }}>
                {DAYS_LABEL.map((d, i) => (
                    <Typography key={i} variant="caption" sx={{ color: 'text.disabled', textAlign: 'center', display: 'block' }}>
                        {d}
                    </Typography>
                ))}
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: '3px', mb: 1 }}>
                {cells.map((c, i) => (
                    <Tooltip key={i} title={`${c.label}: ${c.count} cig${c.count !== 1 ? 's' : ''}`} placement="top">
                        <Box sx={{ aspectRatio: '1', borderRadius: '3px', bgcolor: HM_COLORS[c.ci], cursor: 'pointer' }} />
                    </Tooltip>
                ))}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px', mb: 3 }}>
                <Typography variant="caption" sx={{ color: 'text.disabled' }}>0</Typography>
                {HM_COLORS.slice(1).map((c, i) => (
                    <Box key={i} sx={{ width: 12, height: 12, borderRadius: '2px', bgcolor: c }} />
                ))}
                <Typography variant="caption" sx={{ color: 'text.disabled' }}>10+</Typography>
            </Box>

            <SectionLabel>What triggers you most</SectionLabel>
            <Box sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2, mb: 1.5, boxShadow: 1 }}>
                {sorted.length === 0
                    ? <Typography variant="body2" sx={{ color: 'text.disabled', textAlign: 'center', py: 1 }}>No cigarettes logged yet</Typography>
                    : sorted.map(([k, v]) => {
                        const pct = Math.round(v / total * 100)
                        return (
                            <Box key={k} sx={{ mb: 1.5, '&:last-child': { mb: 0 } }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: '5px' }}>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{k}</Typography>
                                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>{pct}%</Typography>
                                </Box>
                                <Box sx={{ height: 4, bgcolor: 'action.hover', borderRadius: 2, overflow: 'hidden' }}>
                                    <Box sx={{ height: '100%', width: `${pct}%`, bgcolor: 'error.main', borderRadius: 2, transition: 'width 1s ease' }} />
                                </Box>
                            </Box>
                        )
                    })
                }
            </Box>

            <SectionLabel>Weekly summary</SectionLabel>
            <Box sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2, mb: 3, boxShadow: 1 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1 }}>
                    This week:{' '}
                    <Box component="strong" sx={{ color: 'error.main' }}>{weekCigs} cigarette{weekCigs !== 1 ? 's' : ''} smoked</Box>,{' '}
                    <Box component="strong" sx={{ color: 'success.main' }}>{weekResist} craving{weekResist !== 1 ? 's' : ''} resisted</Box>
                </Typography>
                {winRate !== null && (
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Craving win rate:{' '}
                        <Box component="strong" sx={{ color: 'success.main' }}>{winRate}%</Box>
                    </Typography>
                )}
            </Box>
        </Box>
    )
}