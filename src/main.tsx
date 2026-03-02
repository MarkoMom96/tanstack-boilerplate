import '@/index.css'
import { routeTree } from '@/routeTree.gen'
import { QueryClientProvider } from '@tanstack/react-query'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { queryClient } from './config/query'

const router = createRouter({
  routeTree,
  context: {
    queryClient
  },
  defaultPreloadStaleTime: 0,
  defaultPreload: 'intent',
  defaultPendingComponent: () => <div className="flex h-100 items-center justify-center">Loading...</div>,
  defaultErrorComponent: (props) => (
    <div className="flex h-100 items-center justify-center">Error: {props.error?.message ?? 'Unknown error'}</div>
  )
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
)
