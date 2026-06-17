import { Box, BottomNavigation, BottomNavigationAction } from '@mui/material'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'

const TABS = [
  { value: 'today',    label: 'Today',    Icon: HomeOutlinedIcon },
  { value: 'log',      label: 'Log',      Icon: AddCircleOutlineIcon },
  { value: 'history',  label: 'History',  Icon: CalendarMonthOutlinedIcon },
  { value: 'goals',    label: 'Goals',    Icon: EmojiEventsOutlinedIcon },
  { value: 'settings', label: 'Settings', Icon: SettingsOutlinedIcon },
]

export default function BottomTabBar({ tab, onChange }) {
  return (
    <Box sx={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 430,
      zIndex: 100,
      pb: 'env(safe-area-inset-bottom, 0px)',
    }}>
      <BottomNavigation value={tab} onChange={(_, v) => onChange(v)} showLabels>
        {TABS.map(({ value, label, Icon }) => (
          <BottomNavigationAction
            key={value}
            value={value}
            label={label}
            icon={<Icon sx={{ fontSize: 22, strokeWidth: 1.5 }} />}
          />
        ))}
      </BottomNavigation>
    </Box>
  )
}