import { createTheme } from '@mui/material/styles'

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#2563eb',
            light: '#3b82f6',
            dark: '#1e40af',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#a855f7',
            light: '#c084fc',
            dark: '#7e22ce',
            contrastText: '#ffffff',
        },
        success: {
            main: '#10b981',
            light: '#E3FFE4',
            borderLight: '#C1E9C2',
            dark: '#00402C',
        },
        warning: {
            main: '#f59e0b',
            light: '#fbbf24',
            dark: '#d97706',
        },
        error: {
            main: '#ef4444',
            light: '#FFD1D1',
            dark: '#9E4C4C',
        },
        info: {
            main: '#3b82f6',
            light: '#C6E0FF',
            dark: '#2563eb',
        },
        background: {
            default: '#f9fafb',
            paper: '#ffffff',
        },
        text: {
            primary: '#111827',
            secondary: '#6b7280',
            disabled: '#9ca3af',
        },
        divider: '#e5e7eb',
        action: {
            hover: '#f3f4f6',
            selected: '#e5e7eb',
        },
    },

    typography: {
        fontFamily: [
            'Plus Jakarta Sans',
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'sans-serif',
        ].join(','),
        h1: { fontWeight: 700, fontSize: '2.5rem', lineHeight: 1.2, letterSpacing: '-0.02em' },
        h2: { fontWeight: 700, fontSize: '2rem', lineHeight: 1.25, letterSpacing: '-0.015em' },
        h3: { fontWeight: 700, fontSize: '1.75rem', lineHeight: 1.3, letterSpacing: '-0.01em' },
        h4: { fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.35, letterSpacing: '-0.005em' },
        h5: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
        h6: { fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.4 },
        body1: { fontSize: '1rem', lineHeight: 1.6, fontWeight: 400 },
        body2: { fontSize: '0.875rem', lineHeight: 1.57, fontWeight: 400 },
        subtitle1: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.5 },
        subtitle2: { fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.57 },
        button: { fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.75, letterSpacing: '0.01em', textTransform: 'none' },
        caption: { fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.66 },
        overline: { fontSize: '0.75rem', fontWeight: 700, lineHeight: 2.66, letterSpacing: '0.1em', textTransform: 'uppercase' },
    },

    shape: { borderRadius: 8 },

    shadows: [
        'none',
        '0 1px 2px 0 rgba(0,0,0,0.05)',
        '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
        '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
        '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
        '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
        '0 25px 50px -12px rgba(0,0,0,0.25)',
        ...Array(18).fill('0 25px 50px -12px rgba(0,0,0,0.25)'),
    ],

    components: {
        // ── Google Font load ──────────────────────────────────────────
        MuiCssBaseline: {
            styleOverrides: `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap');
    *, *::before, *::after { box-sizing: border-box; }
    html, body, #root { height: 100%; overscroll-behavior: none; }
    body { -webkit-font-smoothing: antialiased; }
    * { -webkit-tap-highlight-color: transparent; }
  `,
        },

        // ── Bottom nav ────────────────────────────────────────────────
        MuiBottomNavigation: {
            styleOverrides: {
                root: {
                    backgroundColor: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderTop: '1px solid #e5e7eb',
                    height: 64,
                },
            },
        },
        MuiBottomNavigationAction: {
            styleOverrides: {
                root: {
                    color: '#9ca3af',
                    minWidth: 0,
                    '&.Mui-selected': { color: '#2563eb' },
                },
                label: {
                    fontSize: '10px !important',
                    letterSpacing: '0.02em',
                },
            },
        },

        // ── Button ────────────────────────────────────────────────────
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 600,
                    padding: '10px 20px',
                    boxShadow: 'none',
                    height: 48,
                    '&:hover': {
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                    },
                    '&:active': { transform: 'scale(0.97)' },
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)' },
                },
            },
        },

        // ── Card ──────────────────────────────────────────────────────
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
                    border: '1px solid #e5e7eb',
                },
            },
        },

        // ── Paper ─────────────────────────────────────────────────────
        MuiPaper: {
            styleOverrides: {
                root: { backgroundImage: 'none' },
            },
        },

        // ── Inputs ────────────────────────────────────────────────────
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': { borderRadius: 8 },
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    backgroundColor: '#ffffff',
                    '& fieldset': { borderColor: '#e5e7eb' },
                    '&:hover fieldset': { borderColor: '#9ca3af' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb !important' },
                },
                input: { fontSize: 14, padding: '11px 14px' },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    fontSize: 12,
                    color: '#6b7280',
                    '&.Mui-focused': { color: '#2563eb' },
                },
            },
        },

        // ── Dialog (bottom sheet) ─────────────────────────────────────
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#ffffff',
                    backgroundImage: 'none',
                    borderRadius: '16px 16px 0 0',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
                    margin: 0,
                    width: '100%',
                    maxWidth: 430,
                    position: 'fixed',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%) !important',
                },
            },
        },

        // ── Snackbar ──────────────────────────────────────────────────
        MuiSnackbar: {
            styleOverrides: { root: { bottom: '84px !important' } },
        },

        // ── Chip ─────────────────────────────────────────────────────
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 500,
                    height: 'auto',
                    padding: '3px 4px',
                },
            },
        },
    },
})

export default theme