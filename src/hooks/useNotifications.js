import { useEffect, useRef } from 'react'
import useStore from '../store/useStore.js'

// Register service worker once
async function getSwRegistration() {
    if (!('serviceWorker' in navigator)) return null
    try {
        return await navigator.serviceWorker.ready
    } catch {
        return null
    }
}

// Schedule via SW (works background) + setTimeout fallback (works foreground)
async function scheduleNotification(title, body, delayMs) {
    if (delayMs < 0) return

    // SW path (background capable)
    const sw = await getSwRegistration()
    if (sw?.active) {
        sw.active.postMessage({
            type: 'SCHEDULE_NOTIFICATION',
            title,
            body,
            delay: delayMs,
        })
        return
    }

    // Fallback: direct setTimeout (tab must stay open)
    setTimeout(() => {
        if (Notification.permission === 'granted') {
            new Notification(title, {
                body,
                icon: '/icons/icon-192.png',
                tag: title,
            })
        }
    }, delayMs)
}

function getDelayMs(timeStr) {
    if (!timeStr) return -1
    const [h, m] = timeStr.split(':').map(Number)
    const now = new Date()
    const target = new Date()
    target.setHours(h, m, 0, 0)
    // If time already passed today → schedule for tomorrow
    if (target.getTime() <= now.getTime()) {
        target.setDate(target.getDate() + 1)
    }
    return target.getTime() - now.getTime()
}

export default function useNotifications() {
    const { notifEnabled, morningTime, eveningTime } = useStore()
    const scheduledRef = useRef(false)


    // Request permission when notifications enabled
    useEffect(() => {
        if (!notifEnabled || !('Notification' in window)) return
        if (Notification.permission === 'default') {
            Notification.requestPermission()
        }
    }, [notifEnabled])

    // Schedule daily reminders whenever settings change
    useEffect(() => {
        if (!notifEnabled || Notification.permission !== 'granted') return

        const morningDelay = getDelayMs(morningTime)
        const eveningDelay = getDelayMs(eveningTime)

        scheduleNotification(
            'Days 🌅',
            "Good morning! Every hour counts. You've got this.",
            morningDelay
        )
        scheduleNotification(
            'Days 🌙',
            "You made it through another day. One more free night — stay strong.",
            eveningDelay
        )

        console.log(`[Notif] Morning in ${Math.round(morningDelay / 60000)}min`)
        console.log(`[Notif] Evening in ${Math.round(eveningDelay / 60000)}min`)
    }, [notifEnabled, morningTime, eveningTime])
}