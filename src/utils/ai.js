export async function loadAIInsight(state) {
    if (!state.apiKey) return null

    const { getStats } = await import('./stats.js')
    const { days, notSmoked, saved, weekResist } = getStats(state)

    const last5 = [...(state.log ?? [])]
        .sort((a, b) => new Date(b.time) - new Date(a.time))
        .slice(0, 5)

    const logSummary = last5.length === 0
        ? 'No recent activity logged.'
        : last5.map(entry => {
            const t = new Date(entry.time)
            const hm = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`
            const day = t.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
            if (entry.type === 'cig') {
                return `- Smoked (trigger: ${entry.trigger ?? 'unknown'}) at ${hm} on ${day}`
            }
            return `- Resisted craving using "${entry.method ?? 'unknown'}" at ${hm} on ${day}`
        }).join('\n')

    // ── Count recent smokes vs resists ────────────────────────────
    const recentSmokes = last5.filter(e => e.type === 'cig').length
    const recentResists = last5.filter(e => e.type === 'resist').length

    const toneHint = recentSmokes > recentResists
        ? 'The user has been struggling recently — be honest, gentle, and re-motivating. Acknowledge the slip without sugarcoating.'
        : recentSmokes === recentResists && last5.length > 0
            ? 'The user is in a mixed phase — acknowledge the struggle but highlight the wins.'
            : 'The user is doing well recently — be warm and encouraging without being over-the-top.'

    const prompt = `You are a compassionate but honest quit-smoking coach.

User profile:
- Name: ${state.name ?? 'not set'}
- Smoke-free for: ${days} day${days !== 1 ? 's' : ''}
- Cigarettes not smoked: ${notSmoked}
- Money saved: ₹${Math.round(saved)}
- Cravings resisted this week: ${weekResist}

Last 5 logged activities (most recent first):
${logSummary}

Tone guidance: ${toneHint}

Write ONE short, personal insight (2 sentences max). Be specific to their recent activity — reference what they actually did (e.g. their trigger or resist method). No lists, no markdown, no generic advice. Sound like a real coach, not a chatbot.`

    try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${state.apiKey}`,
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [{ role: 'user', content: prompt }],
                max_tokens: 100,
                temperature: 0.85,
            }),
        })
        const data = await res.json()
        return data.choices?.[0]?.message?.content?.trim() || null
    } catch {
        return null
    }
}