import { useState } from 'react'
import { Box, Snackbar } from '@mui/material'
import useStore from './store/useStore.js'
import PinLock from './components/PinLock/PinLock.jsx'
import AppShell from './components/layout/AppShell.jsx'
import BottomTabBar from './components/layout/BottomTabBar.jsx'
import TodayScreen from './components/screens/TodayScreen.jsx'
import LogScreen from './components/screens/LogScreen.jsx'
import HistoryScreen from './components/screens/HistoryScreen.jsx'
import GoalsScreen from './components/screens/GoalsScreen.jsx'
import SettingsScreen from './components/screens/SettingsScreen.jsx'
import useNotifications from './hooks/useNotifications.js'

import InstallBanner from './components/shared/InstallBanner.jsx'
import UpdateBanner from './components/shared/UpdateBanner.jsx'

const SCREENS = ['today', 'log', 'history', 'goals', 'settings']

export default function App() {
    useNotifications()
    const setupDone = useStore(s => s.setupDone)
    const [unlocked, setUnlocked] = useState(false)
    const [tab, setTab] = useState('today')
    const [toast, setToast] = useState({ open: false, msg: '' })

    const showToast = (msg) => setToast({ open: true, msg })
    const closeToast = () => setToast(t => ({ ...t, open: false }))

    if (!unlocked) {
        return <PinLock onUnlock={() => setUnlocked(true)} />
    }

    return (
        <AppShell>
            <UpdateBanner />
            <Box sx={{ flex: 1, overflowY: 'auto', pb: '84px' }}>
                {tab === 'today' && <TodayScreen showToast={showToast} />}
                {tab === 'log' && <LogScreen showToast={showToast} />}
                {tab === 'history' && <HistoryScreen />}
                {tab === 'goals' && <GoalsScreen showToast={showToast} />}
                {tab === 'settings' && <SettingsScreen showToast={showToast} />}
            </Box>

            <BottomTabBar tab={tab} onChange={setTab} />

            <Snackbar
                open={toast.open}
                onClose={closeToast}
                message={toast.msg}
                autoHideDuration={2200}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                ContentProps={{
                    sx: {
                        bgcolor: 'text.primary',
                        color: 'background.default',
                        borderRadius: '99px',
                        fontSize: 13,
                        fontWeight: 500,
                        px: 2.5,
                        py: 1.25,
                        minWidth: 0,
                    },
                }}
            />
            <InstallBanner />
        </AppShell>
    )
}