// src/types/constants.js

export const TRIGGERS = [
    { id: 1, label: 'Stress' },
    { id: 2, label: 'Coffee' },
    { id: 3, label: 'Alcohol' },
    { id: 4, label: 'Social' },
    { id: 5, label: 'Boredom' },
    { id: 6, label: 'After meal' },
    { id: 7, label: 'Driving' },
    { id: 8, label: 'Anxiety' },
]

export const RESIST_METHODS = [
    { id: 1, label: 'Walk' },
    { id: 2, label: 'Water' },
    { id: 3, label: 'Breathe' },
    { id: 4, label: 'Gum' },
    { id: 5, label: 'Delay 10min' },
    { id: 6, label: 'Distract' },
    { id: 7, label: 'Push-ups' },
    { id: 8, label: 'Meditate' },
]
export const MILESTONES = [
    { d: 0.014, label: '20 minutes', body: 'Heart rate drops to normal' },
    { d: 0.33, label: '8 hours', body: 'CO levels drop by half' },
    { d: 1, label: '24 hours', body: 'Heart attack risk starts falling' },
    { d: 2, label: '48 hours', body: 'Nerve endings start regrowing' },
    { d: 3, label: '72 hours', body: 'Breathing becomes easier' },
    { d: 7, label: '1 week', body: 'Cilia regrowth complete' },
    { d: 14, label: '2 weeks', body: 'Circulation improves' },
    { d: 30, label: '1 month', body: 'Lung function up 30%' },
    { d: 90, label: '3 months', body: 'Coughing and fatigue decrease' },
    { d: 180, label: '6 months', body: 'Stress levels lower than smokers' },
    { d: 365, label: '1 year', body: 'Heart disease risk halved' },
]

export const DAILY_TIPS = [
    'The first 3 minutes of a craving are the hardest. After that, it fades every time.',
    'Every cigarette you skip is one step closer to your goal.',
    'Drink a glass of water when a craving hits. It works better than it sounds.',
    'Your sense of smell is already recovering. Notice anything different?',
    'Late-night cravings are often just boredom. Try 10 push-ups instead.',
    'Nicotine cravings last 3–5 minutes max. You just have to outlast them.',
    'Logging every craving — even the ones you give in to — is the most effective thing you can do.',
]

export const DEFAULT_STATE = {
    quitDate: null,
    cigsPerDay: 10,
    costPerCig: 10,
    name: '',
    goalName: 'Reward yourself',
    goalAmount: 5000,
    pin: '1234',
    apiKey: '',
    notifEnabled: false,
    morningTime: '08:00',
    eveningTime: '21:00',
    log: [],
    lastInsight: null,
    setupDone: false,
}