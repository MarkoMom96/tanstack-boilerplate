import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      meta: {}
    },
    mutations: {
      meta: {
        shouldLog: true
      }
    }
  }
})

interface MyMeta extends Record<string, unknown> {
  shouldLog?: boolean
}

declare module '@tanstack/react-query' {
  interface Register {
    // queryMeta: MyMeta
    mutationMeta: MyMeta
  }
}
