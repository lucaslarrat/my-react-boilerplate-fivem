import { MutableRefObject, useEffect, useRef } from 'react'
import { noop } from '../utils/misc'

interface NuiMessageData<T = unknown> {
  Action: string
  Payload: T
}

type NuiHandlerSignature<T> = (Payload: T) => void

export const useNuiEvent = <T = unknown>(
  Action: string,
  handler: (Payload: T) => void
) => {
  const savedHandler: MutableRefObject<NuiHandlerSignature<T>> = useRef(noop)

  useEffect(() => {
    savedHandler.current = handler
  }, [handler])

  useEffect(() => {
    const eventListener = (event: MessageEvent<NuiMessageData<T>>) => {
      const { Action: eventAction, Payload } = event.data

      if (savedHandler.current) {
        if (eventAction === Action) {
          savedHandler.current(Payload)
        }
      }
    }

    window.addEventListener('message', eventListener)
    return () => window.removeEventListener('message', eventListener)
  }, [Action])
}
