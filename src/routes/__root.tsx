import * as React from 'react'
import {
  Link,
  Outlet,
  createRootRouteWithContext
} from '@tanstack/react-router'
import { Devtools } from '@/config/devtools'
import type { QueryClient } from '@tanstack/react-query'

type RootContext = {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RootContext>()({
  component: RootComponent
  // pendingMs: 0
})

function RootComponent() {
  return (
    <React.Fragment>
      <div className="mb-2 flex gap-2 border-b-2 border-neutral-500 p-2">
        <Link
          className="text-neutral-300 hover:text-neutral-500 data-status:text-primary-500"
          to="/demo/button"
        >
          Buttons
        </Link>
        <Link
          className="text-neutral-300 hover:text-neutral-500 data-status:text-primary-500"
          to="/demo/input"
        >
          Inputs
        </Link>
      </div>
      <Outlet />
      <Devtools />
    </React.Fragment>
  )
}
