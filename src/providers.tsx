import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { VisibilityProvider } from '@/providers/Visibility'

interface ProvidersProps {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <VisibilityProvider>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </VisibilityProvider>
  )
}
