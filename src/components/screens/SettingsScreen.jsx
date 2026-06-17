import { useState } from 'react'
import { Box, Typography, Switch, Dialog, DialogContent, Button } from '@mui/material'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import SmokeFreeOutlinedIcon from '@mui/icons-material/SmokeFreeOutlined'
import TrackChangesOutlinedIcon from '@mui/icons-material/TrackChangesOutlined'
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined'
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import BiotechOutlinedIcon from '@mui/icons-material/BiotechOutlined'

import useStore from '../../store/useStore.js'
import { getDays } from '../../utils/stats.js'
import ProfileModal from '../modals/ProfileModal.jsx'
import GoalModal from '../modals/GoalModal.jsx'
import ApiKeyModal from '../modals/ApiKeyModal.jsx'
import NotifTimeModal from '../modals/NotifTimeModal.jsx'
import PinChangeModal from '../modals/PinChangeModal.jsx'

// ─── Sub-components ───────────────────────────────────────────────────────────

function SettingsRow({ icon, iconBg, iconColor, label, sub, onClick, right }) {
    return (
        <Box onClick={onClick} sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            px: 2, py: '14px',
            cursor: onClick ? 'pointer' : 'default',
            borderTop: '1px solid', borderColor: 'divider',
            '&:first-of-type': { borderTop: 'none' },
            transition: 'background 0.1s',
            '&:active': onClick ? { bgcolor: 'action.selected' } : {},
        }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                {/* Icon box */}
                <Box sx={{
                    width: 32, height: 32, borderRadius: '8px',
                    bgcolor: iconBg,
                    color: iconColor ?? 'text.secondary',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                    '& svg': { fontSize: 17 },
                }}>
                    {icon}
                </Box>

                {/* Text */}
                <Box>
                    <Typography variant="body2" sx={{
                        color: typeof label === 'string' ? 'text.primary' : undefined,
                    }}>
                        {label}
                    </Typography>
                    {sub && (
                        <Typography variant="caption" sx={{
                            color: 'text.secondary', display: 'block', mt: '1px',
                        }}>
                            {sub}
                        </Typography>
                    )}
                </Box>
            </Box>

            {right !== undefined
                ? right
                : onClick
                    ? <ChevronRightIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                    : null
            }
        </Box>
    )
}

function SettingsCard({ children }) {
    return (
        <Box sx={{
            bgcolor: 'background.paper', border: '1px solid',
            borderColor: 'divider', borderRadius: 2,
            overflow: 'hidden', mb: 1.5, boxShadow: 1,
        }}>
            {children}
        </Box>
    )
}

function GroupLabel({ children }) {
    return (
        <Typography sx={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'text.disabled', mb: 1,
        }}>
            {children}
        </Typography>
    )
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function SettingsScreen({ showToast }) {
    const state = useStore()
    const {
        notifEnabled, morningTime, eveningTime,
        apiKey, quitDate, cigsPerDay,
        goalName, goalAmount,
        update, resetData, exportData,
    } = state

    const [modal, setModal] = useState(null)
    const [resetConfirm, setResetConfirm] = useState(false)

    const quitSub = quitDate
        ? `Since ${new Date(quitDate).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric',
        })} · ${cigsPerDay}/day`
        : 'Set your quit date & habits'

    function toggleNotif() {
        if (!notifEnabled && 'Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(p => {
                if (p === 'granted') update({ notifEnabled: true })
                else showToast('Notification permission denied')
            })
        } else {
            update({ notifEnabled: !notifEnabled })
        }
    }

    function testNotification() {
        if (Notification.permission === 'granted') {
            new Notification('Days', {
                body: 'Notifications are working correctly!',
                icon: '/icons/icon-192.png',
            })
        } else {
            Notification.requestPermission().then(p => {
                if (p === 'granted') {
                    new Notification('Days', { body: 'Permission granted — notifications active!' })
                } else {
                    showToast('Notification permission denied')
                }
            })
        }
    }

    return (
        <Box sx={{ p: '20px 16px', pb: 0 }}>

            {/* ── Profile ──────────────────────────────────────────── */}
            <GroupLabel>Your profile</GroupLabel>
            <SettingsCard>
                <SettingsRow
                    icon={<SmokeFreeOutlinedIcon />}
                    iconBg="success.light"
                    iconColor="success.dark"
                    label="Quit details"
                    sub={quitSub}
                    onClick={() => setModal('profile')}
                />
                <SettingsRow
                    icon={<TrackChangesOutlinedIcon />}
                    iconBg="warning.light"
                    iconColor="warning.dark"
                    label="Money goal"
                    sub={goalName
                        ? `${goalName} · ₹${goalAmount?.toLocaleString('en-IN')}`
                        : 'Set a savings target'
                    }
                    onClick={() => setModal('goal')}
                />
            </SettingsCard>

            {/* ── AI & Notifications ───────────────────────────────── */}
            <GroupLabel>AI & Notifications</GroupLabel>
            <SettingsCard>
                <SettingsRow
                    icon={<SmartToyOutlinedIcon />}
                    iconBg="info.light"
                    iconColor="info.dark"
                    label="OpenAI API key"
                    sub={apiKey ? 'Key set — insights active' : 'Not set — insights disabled'}
                    onClick={() => setModal('api')}
                />
                <SettingsRow
                    icon={<NotificationsOutlinedIcon />}
                    iconBg="action.hover"
                    label="Push reminders"
                    sub={notifEnabled ? 'Enabled' : 'Tap to enable'}
                    right={
                        <Switch
                            checked={notifEnabled}
                            onChange={toggleNotif}
                            size="small"
                            color="primary"
                        />
                    }
                />
                <SettingsRow
                    icon={<BiotechOutlinedIcon />}
                    iconBg="action.hover"
                    label="Test notification"
                    sub="Send a test push now"
                    onClick={testNotification}
                />
                <SettingsRow
                    icon={<AccessTimeOutlinedIcon />}
                    iconBg="action.hover"
                    label="Reminder time"
                    sub={`${morningTime} · ${eveningTime}`}
                    onClick={() => setModal('notif-time')}
                />
            </SettingsCard>

            {/* ── Security ─────────────────────────────────────────── */}
            <GroupLabel>Security</GroupLabel>
            <SettingsCard>
                <SettingsRow
                    icon={<LockOutlinedIcon />}
                    iconBg="action.hover"
                    label="Change PIN"
                    sub="4-digit app lock"
                    onClick={() => setModal('pin')}
                />
            </SettingsCard>

            {/* ── Data ─────────────────────────────────────────────── */}
            <GroupLabel>Data</GroupLabel>
            <SettingsCard>
                <SettingsRow
                    icon={<FileUploadOutlinedIcon />}
                    iconBg="action.hover"
                    label="Export data"
                    sub="Download as JSON"
                    onClick={exportData}
                />
                <SettingsRow
                    icon={<DeleteOutlineIcon />}
                    iconBg="error.light"
                    iconColor="error.main"
                    label={
                        <Box component="span" sx={{ color: 'error.main' }}>
                            Reset all data
                        </Box>
                    }
                    sub="Cannot be undone"
                    onClick={() => setResetConfirm(true)}
                />
            </SettingsCard>

            <Typography variant="caption" sx={{
                display: 'block', textAlign: 'center',
                color: 'text.disabled', py: 2.5,
            }}>
                Days v1.0 · Your data stays on your device
            </Typography>

            {/* ── Modals ───────────────────────────────────────────── */}
            <ProfileModal open={modal === 'profile'} onClose={() => setModal(null)} showToast={showToast} />
            <GoalModal open={modal === 'goal'} onClose={() => setModal(null)} showToast={showToast} />
            <ApiKeyModal open={modal === 'api'} onClose={() => setModal(null)} showToast={showToast} />
            <NotifTimeModal open={modal === 'notif-time'} onClose={() => setModal(null)} showToast={showToast} />
            <PinChangeModal open={modal === 'pin'} onClose={() => setModal(null)} showToast={showToast} />

            {/* ── Reset confirm dialog ─────────────────────────────── */}
            <Dialog open={resetConfirm} onClose={() => setResetConfirm(false)} fullWidth>
                <DialogContent sx={{ p: '20px 16px 28px' }}>
                    <Box sx={{
                        width: 36, height: 3, bgcolor: 'divider',
                        borderRadius: 2, mx: 'auto', mb: 2.5,
                    }} />

                    <Box sx={{
                        width: 48, height: 48, borderRadius: '12px',
                        bgcolor: 'error.light', color: 'error.main',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        mb: 2, '& svg': { fontSize: 24 },
                    }}>
                        <DeleteOutlineIcon />
                    </Box>

                    <Typography variant="h6" sx={{ mb: 0.5 }}>Reset all data?</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                        This will permanently delete all your logs, settings and progress. This cannot be undone.
                    </Typography>

                    <Button fullWidth onClick={() => {
                        resetData()
                        setResetConfirm(false)
                        showToast('Data reset')
                    }} sx={{
                        bgcolor: 'error.light', color: 'error.dark',
                        border: '1px solid', borderColor: 'error.light',
                        borderRadius: 2, height: 48, mb: 1,
                        fontWeight: 600,
                        '&:hover': { bgcolor: 'error.light', opacity: 0.85 },
                    }}>
                        Yes, reset everything
                    </Button>

                    <Button fullWidth onClick={() => setResetConfirm(false)} sx={{
                        color: 'text.secondary',
                        border: '1px solid', borderColor: 'divider',
                        borderRadius: 2, height: 48,
                    }}>
                        Cancel
                    </Button>
                </DialogContent>
            </Dialog>

        </Box>
    )
}