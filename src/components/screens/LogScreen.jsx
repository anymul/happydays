import { useState } from 'react'
import { Box, Typography, Button, useTheme } from '@mui/material'

// Trigger icons
import StressIcon from '@mui/icons-material/SentimentVeryDissatisfied'
import CoffeeIcon from '@mui/icons-material/LocalCafe'
import AlcoholIcon from '@mui/icons-material/SportsBar'
import SocialIcon from '@mui/icons-material/PeopleOutlined'
import BoredIcon from '@mui/icons-material/HourglassEmptyOutlined'
import AfterMealIcon from '@mui/icons-material/RestaurantOutlined'
import DriveIcon from '@mui/icons-material/DirectionsCarOutlined'
import AnxietyIcon from '@mui/icons-material/FavoriteBorderOutlined'

// Resist method icons
import WalkIcon from '@mui/icons-material/DirectionsWalkOutlined'
import WaterIcon from '@mui/icons-material/WaterDropOutlined'
import BreathIcon from '@mui/icons-material/AirOutlined'
import GumIcon from '@mui/icons-material/BlurCircularOutlined'
import DelayIcon from '@mui/icons-material/TimerOutlined'
import DistractIcon from '@mui/icons-material/PhoneAndroidOutlined'
import PushupIcon from '@mui/icons-material/FitnessCenterOutlined'
import MeditateIcon from '@mui/icons-material/SelfImprovementOutlined'

import useStore from '../../store/useStore.js'
import { TRIGGERS, RESIST_METHODS } from '../../types/constants.js'
import SectionLabel from '../shared/SectionLabel.jsx'
import FeedItem from '../shared/FeedItem.jsx'
import EmptyState from '../shared/EmptyState.jsx'

// Map trigger labels → MUI icon components
const TRIGGER_ICONS = {
    'Stress': <StressIcon sx={{ fontSize: 18 }} />,
    'Coffee': <CoffeeIcon sx={{ fontSize: 18 }} />,
    'Alcohol': <AlcoholIcon sx={{ fontSize: 18 }} />,
    'Social': <SocialIcon sx={{ fontSize: 18 }} />,
    'Boredom': <BoredIcon sx={{ fontSize: 18 }} />,
    'After meal': <AfterMealIcon sx={{ fontSize: 18 }} />,
    'Driving': <DriveIcon sx={{ fontSize: 18 }} />,
    'Anxiety': <AnxietyIcon sx={{ fontSize: 18 }} />,
}

// Map resist method labels → MUI icon components
const RESIST_ICONS = {
    'Walk': <WalkIcon sx={{ fontSize: 24 }} />,
    'Water': <WaterIcon sx={{ fontSize: 24 }} />,
    'Breathe': <BreathIcon sx={{ fontSize: 24 }} />,
    'Gum': <GumIcon sx={{ fontSize: 24 }} />,
    'Delay 10min': <DelayIcon sx={{ fontSize: 24 }} />,
    'Distract': <DistractIcon sx={{ fontSize: 24 }} />,
    'Push-ups': <PushupIcon sx={{ fontSize: 24 }} />,
    'Meditate': <MeditateIcon sx={{ fontSize: 24 }} />,
}

export default function LogScreen({ showToast }) {
    const { log, addLog, update } = useStore()
    const [selectedTrigger, setSelectedTrigger] = useState(null)

    function logCig() {
        if (!selectedTrigger) return

        const now = new Date().toISOString()

        addLog({ type: 'cig', trigger: selectedTrigger })

        update({ quitDate: now })

        setSelectedTrigger(null)
        showToast('Logged. Reset your clock. You can do this.')
    }

    function logResist(method) {
        addLog({ type: 'resist', method })
        showToast('Win logged 💪')
    }

    const todayEntries = log
        .filter(e => new Date(e.time).toDateString() === new Date().toDateString())
        .slice()
        .reverse()

    return (
        <Box sx={{ p: '20px 16px', pb: 0 }}>
            <Typography variant="h6" sx={{ mb: '3px' }}>What happened?</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
                Honest data helps you quit. No judgment.
            </Typography>

            {/* ── Smoked section ───────────────────────────────────── */}
            <SectionLabel>I smoked one</SectionLabel>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 1.5 }}>
                {TRIGGERS.map(t => {
                    const selected = selectedTrigger === t.label
                    return (
                        <Box
                            key={t.id}
                            onClick={() => setSelectedTrigger(selected ? null : t.label)}
                            sx={{
                                bgcolor: selected ? 'error.light' : 'background.paper',
                                border: '1px solid',
                                borderColor: selected ? 'error.main' : 'divider',
                                borderRadius: 2,
                                p: '11px 12px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                cursor: 'pointer',
                                transition: 'all 0.15s',
                                boxShadow: selected ? 2 : 1,
                                '&:active': { transform: 'scale(0.97)' },
                            }}
                        >
                            <Box sx={{ color: selected ? 'error.dark' : 'text.primary', lineHeight: 0 }}>
                                {TRIGGER_ICONS[t.label] ?? <StressIcon sx={{ fontSize: 18 }} />}
                            </Box>
                            <Typography
                                variant="body2"
                                sx={{ color: selected ? 'error.dark' : 'text.secondary', fontWeight: selected ? 600 : 400 }}
                            >
                                {t.label}
                            </Typography>
                        </Box>
                    )
                })}
            </Box>

            {selectedTrigger && (
                <Button
                    fullWidth
                    onClick={logCig}
                    sx={{
                        mb: 2,
                        color: 'error.dark',
                        border: '1px solid',
                        borderColor: 'error.light',
                        bgcolor: 'error.light',
                        height: 48,
                        borderRadius: 2,
                        fontWeight: 600,
                        '&:hover': { bgcolor: 'error.light', opacity: 0.85 },
                    }}
                >
                    Log this cigarette
                </Button>
            )}

            {/* ── Resist section ───────────────────────────────────── */}
            <SectionLabel>I resisted a craving</SectionLabel>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 2.5 }}>
                {RESIST_METHODS.map(m => (
                    <Box
                        key={m.id}
                        onClick={() => logResist(m.label)}
                        sx={{
                            bgcolor: 'success.light',
                            border: '1px solid',
                            borderColor: 'success.borderLight',
                            borderRadius: 2,
                            p: '16px 12px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.15s',
                            '&:active': { transform: 'scale(0.96)', opacity: 0.85 },
                        }}
                    >
                        <Box sx={{ color: 'success.dark', lineHeight: 0 }}>
                            {RESIST_ICONS[m.label] ?? <WalkIcon sx={{ fontSize: 24 }} />}
                        </Box>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'success.dark', textAlign: 'center' }}>
                            {m.label}
                        </Typography>
                    </Box>
                ))}
            </Box>

            {/* ── Today's feed ─────────────────────────────────────── */}
            <SectionLabel>Today's log</SectionLabel>
            <Box sx={{
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: '4px 16px',
                mb: 3,
                boxShadow: 1,
            }}>
                {todayEntries.length === 0
                    ? <EmptyState message="Nothing logged today yet" />
                    : todayEntries.map((e, i) => <FeedItem key={i} entry={e} />)
                }
            </Box>
        </Box>
    )
}