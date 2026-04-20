import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import DashboardPage from '../pages/DashboardPage'
import TheoryPage from '../pages/TheoryPage'
import VisualizerPage from '../pages/VisualizerPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'visualizer',
        element: <VisualizerPage />,
      },
      {
        path: 'theory',
        element: <TheoryPage />,
      },
    ],
  },
])
