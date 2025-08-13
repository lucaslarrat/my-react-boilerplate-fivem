import { isEnvBrowser } from './misc'

export async function fetchNui<T = unknown>(
  EventName: string,
  Payload?: unknown,
  MockData?: T
): Promise<T> {
  const options = {
    method: 'post',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(Payload),
  }

  if (isEnvBrowser() && MockData) return MockData

  const ResourceName = (window as any).GetParentResourceName
    ? (window as any).GetParentResourceName()
    : 'my-react-boilerplate-fivem'

  const resp = await fetch(`https://${ResourceName}/${EventName}`, options)

  const respFormatted = await resp.json()

  return respFormatted
}
