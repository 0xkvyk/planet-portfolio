interface TurnstileOptions {
  sitekey: string
  theme: 'light' | 'dark' | 'auto'
  callback: (token: string) => void
  'error-callback': () => void
  'expired-callback': () => void
  'timeout-callback': () => void
}

interface TurnstileAPI {
  render(
    container: HTMLElement,
    options: TurnstileOptions
  ): string

  reset(widgetId: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    turnstile?: TurnstileAPI
  }
}

let loading: Promise<TurnstileAPI> | null = null

export function loadTurnstile():
  Promise<TurnstileAPI> {

  if (window.turnstile) {
    return Promise.resolve(window.turnstile)
  }

  if (loading) return loading

  loading = new Promise<TurnstileAPI>(
    (resolve, reject) => {

      const script = document.createElement('script')

      const timeout = window.setTimeout(() => {
        script.remove()
        reject(new Error(
          'Security verification took too long to load.'
        ))
      }, 20000)

      script.src =
        'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

      script.async = true

      script.onload = () => {
        window.clearTimeout(timeout)

        if (window.turnstile) {
          resolve(window.turnstile)
        } else {
          script.remove()
          reject(new Error(
            'Security verification is unavailable.'
          ))
        }
      }

      script.onerror = () => {
        window.clearTimeout(timeout)
        script.remove()

        reject(new Error(
          'Unable to load security verification.'
        ))
      }

      document.head.append(script)
    }
  ).catch(error => {
    loading = null
    throw error
  })

  return loading
}

export async function createTurnstileChallenge(
  container: HTMLElement,
  onVerified: (token: string) => void,
  onError: (message: string) => void
) {
  const sitekey =
    import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim()

  if (!sitekey) {
    throw new Error(
      'Turnstile site key is missing.'
    )
  }

  const api = await loadTurnstile()

  container.replaceChildren()

  const widgetId = api.render(container, {
    sitekey,
    theme: 'dark',

    callback: token => {
      onVerified(token)
    },

    'error-callback': () => {
      onVerified('')
      onError(
        'Verification failed. Please try again.'
      )
    },

    'expired-callback': () => {
      onVerified('')
      onError(
        'Verification expired. Please verify again.'
      )
    },

    'timeout-callback': () => {
      onVerified('')
      onError(
        'Verification timed out. Please try again.'
      )
    }
  })

  let removed = false

  return {
    reset() {
      if (removed) return

      onVerified('')
      api.reset(widgetId)
    },

    remove() {
      if (removed) return

      removed = true
      onVerified('')
      api.remove(widgetId)
    }
  }
}
