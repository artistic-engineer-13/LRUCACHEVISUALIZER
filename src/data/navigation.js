import { Activity, Binary, LayoutDashboard } from 'lucide-react'

export const appNavigation = [
  {
    label: 'Dashboard',
    to: '/',
    Icon: LayoutDashboard,
    end: true,
  },
  {
    label: 'Visualizer',
    to: '/visualizer',
    Icon: Activity,
  },
  {
    label: 'Theory',
    to: '/theory',
    Icon: Binary,
  },
]
