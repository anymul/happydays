// utils/stats.js
export function getDays(quitDate) {
    if (!quitDate) return 0
    return Math.max(0, Math.floor((Date.now() - new Date(quitDate).getTime()) / 86400000))
}

export function getStats(state) {
    const days = getDays(state.quitDate)
    const notSmoked = days * state.cigsPerDay
    const saved = notSmoked * state.costPerCig
    const timeHrs = ((notSmoked * 5) / 60).toFixed(1)
    const cutoff = Date.now() - 7 * 86400000
    const weekResist = state.log.filter(
        e => e.type === 'resist' && new Date(e.time).getTime() > cutoff
    ).length
    return { days, notSmoked, saved, timeHrs, weekResist }
}

export function getNextMilestone(days, milestones) {
    const next = milestones.find(m => m.d > days)
    if (!next) return '🏆 1 year achieved'
    const rem = next.d - days
    if (rem < 1) {
        const hrs = Math.round(rem * 24)
        return `${next.label} in ${hrs} hr${hrs !== 1 ? 's' : ''}`
    }
    const d = Math.ceil(rem)
    return `${next.label} in ${d} day${d !== 1 ? 's' : ''}`
}

export function getCoPct(days) { return Math.min(days / 0.5 * 100, 100) }
export function getCiliaPct(days) { return Math.max(0, Math.min((days - 3) / 11 * 100, 100)) }