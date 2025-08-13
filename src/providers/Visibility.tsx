import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react'
import { useNuiEvent } from '@/hooks/use-nui-event'
import { isEnvBrowser } from '@/utils/misc'
import { fetchNui } from '@/utils/fetchNui'
import { twMerge } from 'tailwind-merge'

import { debugData } from '@/utils/debugData'

debugData([{ Action: 'Open', Payload: true }])

interface VisibilityContextProps {
  setVisible: (visible: boolean) => void
  visible: boolean
}

const VisibilityCtx = createContext<VisibilityContextProps | null>(null)

export function VisibilityProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false)

  useNuiEvent<boolean>('Open', setVisible)

  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      if (visible && e.code === 'Escape') {
        if (!isEnvBrowser()) {
          const resp = await fetchNui('Close')
          if (resp === 'Ok') setVisible(false)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [visible])

  return (
    <VisibilityCtx.Provider
      value={{
        visible,
        setVisible,
      }}
    >
      <div className={twMerge('h-dvh', visible ? 'visible' : 'hidden')}>
        {children}
      </div>
    </VisibilityCtx.Provider>
  )
}
