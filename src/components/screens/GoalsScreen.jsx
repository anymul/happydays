import { Box, Typography } from '@mui/material'
import useStore from '../../store/useStore.js'
import { getStats, getDays } from '../../utils/stats.js'
import { MILESTONES } from '../../types/constants.js'
import SectionLabel from '../shared/SectionLabel.jsx'

// Milestone icons
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined'
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined'
import AirOutlinedIcon from '@mui/icons-material/AirOutlined'
import DirectionsRunOutlinedIcon from '@mui/icons-material/DirectionsRunOutlined'
import SelfImprovementOutlinedIcon from '@mui/icons-material/SelfImprovementOutlined'
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined'
import StarOutlinedIcon from '@mui/icons-material/StarOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
// Map milestone label → icon component
const MILESTONE_ICONS = {
    '20 minutes': <TimerOutlinedIcon sx={{ fontSize: 20 }} />,
    '8 hours': <AirOutlinedIcon sx={{ fontSize: 20 }} />,
    '24 hours': <FavoriteOutlinedIcon sx={{ fontSize: 20 }} />,
    '48 hours': <MonitorHeartOutlinedIcon sx={{ fontSize: 20 }} />,
    '72 hours': <SelfImprovementOutlinedIcon sx={{ fontSize: 20 }} />,
    '1 week': <DirectionsRunOutlinedIcon sx={{ fontSize: 20 }} />,
    '2 weeks': <StarOutlinedIcon sx={{ fontSize: 20 }} />,
    '1 month': <EmojiEventsOutlinedIcon sx={{ fontSize: 20 }} />,
    '3 months': <EmojiEventsOutlinedIcon sx={{ fontSize: 20 }} />,
    '6 months': <EmojiEventsOutlinedIcon sx={{ fontSize: 20 }} />,
    '1 year': <EmojiEventsOutlinedIcon sx={{ fontSize: 20 }} />,
}

function getMilestoneIcon(label) {
    return MILESTONE_ICONS[label] ?? <StarOutlinedIcon sx={{ fontSize: 20 }} />
}

export default function GoalsScreen() {
    const state = useStore()
    const { saved } = getStats(state)
    const days = getDays(state.quitDate)

    const pct = state.goalAmount ? Math.min(saved / state.goalAmount * 100, 100) : 0
    const dPerDay = state.costPerCig * state.cigsPerDay
    const daysLeft = dPerDay && state.goalAmount
        ? Math.max(0, Math.ceil((state.goalAmount - saved) / dPerDay)) : null

    return (
        <Box sx={{ p: '20px 16px', pb: 0 }}>

            {/* ── Health milestones ─────────────────────────────────── */}
            <SectionLabel sx={{ mt: 0 }}>Health recovery</SectionLabel>
            <Box sx={{
                bgcolor: 'background.paper', border: '1px solid',
                borderColor: 'divider', borderRadius: 2,
                p: '4px 16px', mb: 2, boxShadow: 1,
            }}>
                {MILESTONES.map((m, i) => {
                    const done = days >= m.d
                    const isNext = !done && MILESTONES.filter(x => x.d <= days).length === i

                    return (
                        <Box key={m.d} sx={{
                            display: 'flex', alignItems: 'center', gap: '14px',
                            py: '14px',
                            borderBottom: i < MILESTONES.length - 1 ? '1px solid' : 'none',
                            borderColor: 'divider',
                        }}>
                            {/* Icon box */}
                            <Box sx={{
                                width: 40, height: 40, borderRadius: '10px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0,
                                bgcolor: done ? 'success.light' : isNext ? 'warning.light' : 'action.hover',
                                color: done ? 'success.dark' : isNext ? 'warning.dark' : 'text.disabled',
                            }}>
                                {done || isNext
                                    ? getMilestoneIcon(m.label)
                                    : <LockOutlinedIcon sx={{ fontSize: 18 }} />
                                }
                            </Box>

                            {/* Text */}
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" sx={{
                                    fontWeight: 500,
                                    color: done || isNext ? 'text.primary' : 'text.disabled',
                                }}>
                                    {m.label}
                                </Typography>
                                <Typography variant="caption" sx={{
                                    color: done || isNext ? 'text.secondary' : 'text.disabled',
                                    mt: '2px', display: 'block',
                                }}>
                                    {m.body}
                                </Typography>
                            </Box>

                            {/* Done checkmark */}
                            {done && (
                                <CheckCircleOutlinedIcon sx={{ fontSize: 20, color: 'success.main', flexShrink: 0 }} />
                            )}
                        </Box>
                    )
                })}
            </Box>

            {/* ── Money goal ───────────────────────────────────────── */}
            <SectionLabel>Money goal</SectionLabel>
            <Box sx={{
                bgcolor: 'background.paper', border: '1px solid',
                borderColor: 'divider', borderRadius: 2,
                p: 2, mb: 3, boxShadow: 1,
            }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: '10px' }}>
                    Saving towards{' '}
                    <Box component="strong" sx={{ color: 'text.primary' }}>
                        {state.goalName}
                    </Box>
                </Typography>

                <Typography sx={{
                    fontSize: 32, fontWeight: 700,
                    color: 'success.main', lineHeight: 1,
                }}>
                    ₹{Math.round(saved).toLocaleString('en-IN')}
                </Typography>

                <Typography variant="caption" sx={{
                    color: 'text.disabled', display: 'block', mt: '4px', mb: 1.5,
                }}>
                    of ₹{state.goalAmount?.toLocaleString('en-IN')}
                    {daysLeft !== null ? ` — ${daysLeft} days to go` : ''}
                </Typography>

                {/* Progress bar */}
                <Box sx={{ height: 4, bgcolor: 'action.hover', borderRadius: 2, overflow: 'hidden', mb: 1 }}>
                    <Box sx={{
                        height: '100%', width: `${pct}%`,
                        bgcolor: 'success.main', borderRadius: 2,
                        transition: 'width 1s ease',
                    }} />
                </Box>

                {dPerDay > 0 && (
                    <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                        Saving ₹{Math.round(dPerDay)}/day
                    </Typography>
                )}
            </Box>

        </Box>
    )
}