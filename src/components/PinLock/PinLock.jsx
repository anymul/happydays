import { useState } from 'react'
import { Box, Typography, Button } from '@mui/material'
import BackspaceOutlinedIcon from '@mui/icons-material/BackspaceOutlined'
import useStore from '../../store/useStore.js'
import PinDots from './PinDots.jsx'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫']

export default function PinLock({ onUnlock }) {
    const { pin, setupDone, update } = useStore()
    const [input, setInput] = useState('')
    const [error, setError] = useState('')
    const [setupBuf, setSetupBuf] = useState('')
    const [phase, setPhase] = useState(setupDone ? 'unlock' : 'set')

    function press(k) {
        if (k === '⌫') { setInput(p => p.slice(0, -1)); setError(''); return }
        if (input.length >= 4) return
        const next = input + k
        setInput(next)
        if (next.length === 4) setTimeout(() => check(next), 80)
    }

    function check(val) {
        if (phase === 'set') {
            if (!setupBuf) { setSetupBuf(val); setInput(''); return }
            if (val === setupBuf) {
                update({ pin: val, setupDone: true })
                onUnlock()
            } else {
                setError('PINs did not match — try again')
                setSetupBuf('')
                setInput('')
                setTimeout(() => setError(''), 1400)
            }
        } else {
            if (val === pin) { onUnlock() }
            else {
                setError('Wrong PIN')
                setInput('')
                setTimeout(() => setError(''), 1400)
            }
        }
    }

    const title = phase === 'unlock' ? 'Days'
        : setupBuf ? 'Confirm PIN' : 'Set your PIN'
    const sub = phase === 'unlock' ? 'Enter your PIN to continue'
        : setupBuf ? 'Repeat your new PIN' : 'Choose a 4-digit PIN to protect your data'

    return (
        <Box sx={{
            position: 'fixed', inset: 0,
            bgcolor: 'background.default',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 4, maxWidth: 430, mx: 'auto',
        }}>
            <Box sx={{ textAlign: 'center' }}>
                <Typography sx={{ fontSize: 40, mb: 0.5 }}>🌿</Typography>
                <Typography variant="h6" sx={{ color: 'text.primary' }}>{title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, maxWidth: 220 }}>{sub}</Typography>
            </Box>

            <PinDots length={input.length} error={!!error} />

            <Typography variant="caption" sx={{ color: 'error.main', height: 20, textAlign: 'center', minWidth: 200, display: 'block' }}>
                {error}
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', width: 260 }}>
                {KEYS.map((k, i) => (
                    k === '' ? <Box key={i} /> :
                        k === '⌫' ? (
                            <Button key={i} onClick={() => press('⌫')} sx={{
                                height: 68,
                                color: 'text.secondary',
                                bgcolor: 'background.paper',
                                border: '1px solid',
                                borderColor: 'divider',
                                borderRadius: 2,
                                minWidth: 0,
                                boxShadow: 1,
                                '&:active': { bgcolor: 'action.selected', transform: 'scale(0.95)' },
                            }}>
                                <BackspaceOutlinedIcon sx={{ fontSize: 20 }} />
                            </Button>
                        ) : (
                            <Button key={i} onClick={() => press(k)} sx={{
                                height: 68,
                                fontSize: 22,
                                fontWeight: 400,
                                color: 'text.primary',
                                bgcolor: 'background.paper',
                                border: '1px solid',
                                borderColor: 'divider',
                                borderRadius: 2,
                                minWidth: 0,
                                boxShadow: 1,
                                '&:active': { bgcolor: 'action.selected', transform: 'scale(0.95)' },
                            }}>
                                {k}
                            </Button>
                        )
                ))}
            </Box>
        </Box>
    )
}