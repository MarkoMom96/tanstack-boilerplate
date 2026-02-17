import * as React from 'react'
import { Link, Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { Devtools } from '@/devtools'
import type { QueryClient } from '@tanstack/react-query'

type RootContext = {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RootContext>()({
  component: RootComponent
})

function RootComponent() {
  return (
    <React.Fragment>
      <div className="mb-2 border-b-2 border-neutral-500 p-2">
        <Link activeProps={{ className: 'font-bold text-primary-500' }} to="/components/button">
          Components
        </Link>
      </div>
      <Outlet />
      <Devtools />
    </React.Fragment>
  )
}
