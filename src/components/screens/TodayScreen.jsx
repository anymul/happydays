import { useEffect, useState } from 'react'
import { Box, Typography, IconButton, useTheme } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import RefreshIcon from '@mui/icons-material/Refresh'
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined'
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import SmokeFreeIcon from '@mui/icons-material/SmokeFree'

import useStore from '../../store/useStore.js'
import { getDays } from '../../utils/stats.js'
import { MILESTONES, DAILY_TIPS } from '../../types/constants.js'
import { loadAIInsight } from '../../utils/ai.js'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseQuitDate(quitDate) {
    if (!quitDate) return null
    const d = new Date(quitDate)
    // Full ISO string (e.g. from new Date().toISOString()) — use directly
    // Date-only string (e.g. "2026-06-18") — parse as local midnight to avoid UTC offset bug
    if (quitDate.length <= 10) {
        return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0)
    }
    return d
}

function getElapsedSeconds(quitDate) {
    if (!quitDate) return 0
    const start = parseQuitDate(quitDate)
    if (!start) return 0
    return Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000))
}

function getDayProgress(quitDate) {
    if (!quitDate) return { pct: 0, label: '24 HOURS', dayNum: 1 }
    const start = parseQuitDate(quitDate)
    const elapsed = Date.now() - start.getTime()
    if (elapsed < 0) return { pct: 0, label: '24 HOURS', dayNum: 1 }
    const dayNum = Math.max(1, Math.floor(elapsed / 86400000) + 1)
    const withinDay = elapsed % 86400000
    const pct = parseFloat(((withinDay / 86400000) * 100).toFixed(1))
    const hoursLeft = Math.ceil((86400000 - withinDay) / 3600000)
    const label = hoursLeft <= 1 ? 'ALMOST THERE!' : `${hoursLeft} HOURS`
    return { pct, label, dayNum }
}

function formatDuration(totalSeconds) {
    if (totalSeconds <= 0) return '00m 00s'
    const d = Math.floor(totalSeconds / 86400)
    const h = Math.floor((totalSeconds % 86400) / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    if (d > 0) return `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`
    if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`
    return `${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`
}

function formatLifeRegained(totalSeconds, cigsPerDay) {
    const cigsNotSmoked = (totalSeconds / 86400) * cigsPerDay
    const lifeSeconds = Math.floor(cigsNotSmoked * 5 * 60)
    return formatDuration(lifeSeconds)
}

function getCigsNotSmoked(totalSeconds, cigsPerDay) {
    return ((totalSeconds / 86400) * cigsPerDay).toFixed(1)
}

function getMoneySaved(totalSeconds, cigsPerDay, costPerCig) {
    const cigs = (totalSeconds / 86400) * cigsPerDay
    return (cigs * costPerCig).toFixed(2)
}

function getTagline(quitDate, milestones) {
    const days = getDays(quitDate)
    const next = milestones.find(m => m.d > days)
    if (!next) return "Every Day I'm Winning! 🏆"
    const rem = next.d - days
    if (rem < 1) {
        const mins = Math.round(rem * 24 * 60)
        if (mins < 60) return `${next.label} milestone in ${mins} min!`
        return `${next.label} milestone in ${Math.round(rem * 24)}h!`
    }
    const d = Math.ceil(rem)
    return `${d} day${d !== 1 ? 's' : ''} to ${next.label} milestone`
}

// ─── Arc Gauge ────────────────────────────────────────────────────────────────

function ArcGauge({ pct, label, dayNum }) {
    const theme = useTheme()
    const SIZE = 240
    const CX = SIZE / 2
    const CY = SIZE / 2
    const R = 95
    const STROKE = 8
    const START_DEG = 135
    const SWEEP_DEG = 270
    const END_DEG = START_DEG + SWEEP_DEG

    function toXY(deg, r) {
        const rad = ((deg - 90) * Math.PI) / 180
        return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) }
    }

    function describeArc(startD, endD) {
        const s = toXY(startD, R)
        const e = toXY(endD, R)
        const large = endD - startD > 180 ? 1 : 0
        return `M ${s.x.toFixed(3)} ${s.y.toFixed(3)} A ${R} ${R} 0 ${large} 1 ${e.x.toFixed(3)} ${e.y.toFixed(3)}`
    }

    const fillEndDeg = START_DEG + (SWEEP_DEG * Math.min(pct, 100)) / 100

    return (
        <Box sx={{ position: 'relative', width: SIZE, height: SIZE, mx: 'auto' }}>
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
                {/* Track */}
                <path
                    d={describeArc(START_DEG, END_DEG)}
                    fill="none"
                    stroke={theme.palette.action.selected}
                    strokeWidth={STROKE}
                    strokeLinecap="round"
                />
                {/* Fill */}
                {pct > 0.2 && (
                    <path
                        d={describeArc(START_DEG, fillEndDeg)}
                        fill="none"
                        stroke={theme.palette.primary.main}
                        strokeWidth={STROKE}
                        strokeLinecap="round"
                        style={{ transition: 'all 1.5s ease' }}
                    />
                )}
            </svg>

            {/* Center text */}
            <Box sx={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                mt: '-12px',
            }}>
                <Typography sx={{
                    fontSize: 11, fontWeight: 500, letterSpacing: '0.14em',
                    color: 'text.disabled', textTransform: 'uppercase', lineHeight: 1, mb: '8px',
                }}>
                    Day {dayNum}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'baseline', lineHeight: 1 }}>
                    <Typography sx={{
                        fontSize: 54, fontWeight: 300, color: 'primary.main',
                        lineHeight: 1, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em',
                    }}>
                        {pct.toFixed(1)}
                    </Typography>
                    <Typography sx={{
                        fontSize: 22, fontWeight: 400, color: 'primary.main',
                        lineHeight: 1, ml: '2px', mb: '8px',
                    }}>
                        %
                    </Typography>
                </Box>

                <Typography sx={{
                    fontSize: 12, fontWeight: 500, letterSpacing: '0.1em',
                    color: 'text.secondary', textTransform: 'uppercase', mt: '8px',
                }}>
                    {label}
                </Typography>
            </Box>
        </Box>
    )
}

// ─── Metric Tile ──────────────────────────────────────────────────────────────

function MetricTile({ icon, value, label }) {
    return (
        <Box sx={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: '7px', py: 3, px: 1.5,
        }}>
            <Box sx={{ color: 'text.disabled', '& svg': { fontSize: 26 } }}>
                {icon}
            </Box>
            <Typography sx={{
                fontSize: 19, fontWeight: 600, color: 'primary.main',
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '-0.01em', lineHeight: 1.15,
                textAlign: 'center',
            }}>
                {value}
            </Typography>
            <Typography variant="caption" sx={{
                color: 'text.secondary', textAlign: 'center',
                lineHeight: 1.3, fontSize: '0.68rem',
            }}>
                {label}
            </Typography>
        </Box>
    )
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function TodayScreen({ showToast }) {
    // ✅ Full store subscription — re-renders on ANY state change (inc. quitDate)
    const state = useStore()
    const { quitDate, cigsPerDay, costPerCig, apiKey, lastInsight, update } = state

    const [tick, setTick] = useState(0)
    const [insight, setInsight] = useState(lastInsight?.text || '')
    const [insightLoading, setInsightLoading] = useState(false)

    // ── Live tick every second ────────────────────────────────────
    useEffect(() => {
        const id = setInterval(() => setTick(t => t + 1), 1000)
        return () => clearInterval(id)
    }, [])

    // ── AI insight fetch ──────────────────────────────────────────
    useEffect(() => {
        const today = new Date().toDateString()
        if (lastInsight?.date === today) { setInsight(lastInsight.text); return }
        if (!apiKey) return
        setInsightLoading(true)
        loadAIInsight(state).then(text => {
            if (text) { update({ lastInsight: { text, date: today } }); setInsight(text) }
            setInsightLoading(false)
        })
    }, [apiKey])

    // ✅ All values recomputed on every render (every second + every store change)
    // quitDate is always fresh because useStore() re-renders on store update
    const elapsed = getElapsedSeconds(quitDate)
    const { pct, label, dayNum } = getDayProgress(quitDate)
    const smokeFreeDuration = formatDuration(elapsed)
    const moneySaved = getMoneySaved(elapsed, cigsPerDay, costPerCig)
    const lifeRegained = formatLifeRegained(elapsed, cigsPerDay)
    const cigsNotSmoked = getCigsNotSmoked(elapsed, cigsPerDay)
    const tagline = getTagline(quitDate, MILESTONES)
    const tip = DAILY_TIPS[new Date().getDate() % DAILY_TIPS.length]

    // ── No quit date ─────────────────────────────────────────────
    if (!quitDate) {
        return (
            <Box sx={{ p: '20px 16px' }}>
                <Box sx={{
                    textAlign: 'center', py: 5, px: 3, mt: 3,
                    bgcolor: 'background.paper', border: '1px solid',
                    borderColor: 'divider', borderRadius: 3, boxShadow: 1,
                }}>
                    <Typography sx={{ fontSize: 38, mb: 1.5 }}>🌿</Typography>
                    <Typography variant="h6" sx={{ mb: 1 }}>Ready to start?</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Go to <strong>Settings → Quit details</strong> to set your quit date and begin tracking.
                    </Typography>
                </Box>
            </Box>
        )
    }

    return (
        <Box sx={{ bgcolor: 'background.default', pb: 2 }}>

            {/* ── Header ───────────────────────────────────────────── */}
            <Box sx={{
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                px: 2, pt: 2, pb: 0,
            }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Day {dayNum}
                </Typography>
                <IconButton size="small" sx={{ color: 'text.secondary' }}>
                    <MoreVertIcon />
                </IconButton>
            </Box>

            {/* ── Arc gauge ────────────────────────────────────────── */}
            <Box sx={{ px: 2, pt: 0.5, pb: 0 }}>
                <ArcGauge pct={pct} label={label} dayNum={dayNum} />
            </Box>

            {/* ── Tagline ──────────────────────────────────────────── */}
            <Box sx={{ textAlign: 'center', px: 3, pb: 2.5, mt: '-8px' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {tagline}
                </Typography>
            </Box>

            {/* ── Metric grid ──────────────────────────────────────── */}
            <Box sx={{
                bgcolor: 'background.paper',
                border: '1px solid', borderColor: 'divider',
                borderRadius: 3, mx: 2, boxShadow: 2,
                overflow: 'hidden',
            }}>
                {/* Top row */}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                    <MetricTile
                        icon={<FlagOutlinedIcon />}
                        value={smokeFreeDuration}
                        label="Smoke Free"
                    />
                    <Box sx={{ borderLeft: '1px solid', borderColor: 'divider' }}>
                        <MetricTile
                            icon={<SavingsOutlinedIcon />}
                            value={`₹ ${moneySaved}`}
                            label="Money Saved"
                        />
                    </Box>
                </Box>

                {/* Horizontal divider + spinning refresh */}
                <Box sx={{
                    position: 'relative', height: '1px', bgcolor: 'divider',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Box sx={{
                        position: 'absolute',
                        bgcolor: 'background.paper',
                        border: '1px solid', borderColor: 'divider',
                        borderRadius: '50%', width: 36, height: 36,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 2,
                    }}>
                        <RefreshIcon sx={{
                            fontSize: 18, color: 'primary.main',
                            
                        }} />
                    </Box>
                </Box>

                {/* Bottom row */}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                    <MetricTile
                        icon={<AccessTimeOutlinedIcon />}
                        value={lifeRegained}
                        label="Life Regained"
                    />
                    <Box sx={{ borderLeft: '1px solid', borderColor: 'divider' }}>
                        <MetricTile
                            icon={<SmokeFreeIcon />}
                            value={cigsNotSmoked}
                            label="Cigarettes Not Smoked"
                        />
                    </Box>
                </Box>
            </Box>

            {/* ── Daily tip ────────────────────────────────────────── */}
            <Box sx={{ px: 2, pt: 2 }}>
                <Box sx={{
                    bgcolor: 'success.light', border: '1px solid',
                    borderColor: 'success.light', borderRadius: 2, p: '14px 16px',
                }}>
                    <Typography sx={{
                        fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                        textTransform: 'uppercase', color: 'success.dark',
                        mb: '6px', display: 'block',
                    }}>
                        Daily tip
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'success.dark', lineHeight: 1.6 }}>
                        {tip}
                    </Typography>
                </Box>
            </Box>

            {/* ── AI Insight ───────────────────────────────────────── */}
            {(apiKey || insightLoading) && (
                <Box sx={{ px: 2, pt: 1.5 }}>
                    <Box sx={{
                        bgcolor: 'info.light', border: '1px solid',
                        borderColor: 'info.light', borderRadius: 2, p: '14px 16px',
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Box sx={{
                                width: 6, height: 6, borderRadius: '50%', bgcolor: 'info.dark',
                                animation: 'pulse 2s infinite',
                                '@keyframes pulse': {
                                    '0%,100%': { opacity: 1 },
                                    '50%': { opacity: 0.4 },
                                },
                            }} />
                            <Typography sx={{
                                fontSize: 11, fontWeight: 700, letterSpacing: '0.06em',
                                textTransform: 'uppercase', color: 'info.dark',
                            }}>
                                AI Insight
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{
                            color: 'info.dark', lineHeight: 1.55,
                            fontStyle: insightLoading ? 'italic' : 'normal',
                        }}>
                            {insightLoading ? 'Loading your personalised insight…' : insight}
                        </Typography>
                    </Box>
                </Box>
            )}

        </Box>
    )
}