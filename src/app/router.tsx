import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router'
import RouteError from '@/pages/RouteError'
import Home from '@/pages/Home'
import { Layout } from './layout/Layout'

const page = (load: () => Promise<{ default: ComponentType }>) => ({
  lazy: async () => ({ Component: (await load()).default }),
})

export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Layout />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <Home /> },
          { path: 'search', ...page(() => import('@/pages/Search')) },
          { path: 'places/:slug', ...page(() => import('@/pages/ListingDetail')) },
          { path: 'discover', ...page(() => import('@/pages/Discover')) },
          { path: 'about', ...page(() => import('@/pages/About')) },
          { path: 'faq', ...page(() => import('@/pages/Faq')) },
          { path: 'privacy', ...page(() => import('@/pages/Privacy')) },
          { path: 'terms', ...page(() => import('@/pages/Terms')) },
          { path: 'contact', ...page(() => import('@/pages/Contact')) },
          { path: 'login', ...page(() => import('@/pages/Login')) },
          ...(import.meta.env.DEV
            ? [{ path: 'styleguide', ...page(() => import('@/pages/Styleguide')) }]
            : []),
          { path: '*', ...page(() => import('@/pages/NotFound')) },
        ],
      },
    ],
  },
])
