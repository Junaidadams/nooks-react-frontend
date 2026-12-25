import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router'
import { RequireAuth } from '@/features/auth/RequireAuth'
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
          { path: 'register', ...page(() => import('@/pages/Register')) },
          { path: 'verify-email', ...page(() => import('@/pages/VerifyEmail')) },
          { path: 'reset-password', ...page(() => import('@/pages/ResetPassword')) },
          {
            element: <RequireAuth />,
            children: [
              { path: 'account', ...page(() => import('@/pages/Account')) },
              { path: 'account/likes', ...page(() => import('@/pages/MyLikes')) },
            ],
          },
          ...(import.meta.env.DEV
            ? [{ path: 'styleguide', ...page(() => import('@/pages/Styleguide')) }]
            : []),
          { path: '*', ...page(() => import('@/pages/NotFound')) },
        ],
      },
    ],
  },
])
