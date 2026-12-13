import { requireSupabase } from './supabase'

export interface ContributionStatus {
  authenticated: boolean
  has_contributed: boolean
  animal_name?: string | null
  contributed_at?: string | null
}

// Restore an existing visitor session without creating
// an anonymous account for ordinary portfolio browsing.
export async function getVisitorSession() {
  const client = requireSupabase()

  const { data, error } = await client.auth.getSession()

  if (error) throw error

  return data.session
}

// Establish an anonymous identity only when a visitor
// chooses to contribute an animal.
export async function ensureVisitorIdentity(
  captchaToken?: string
) {
  const client = requireSupabase()

  const existing = await getVisitorSession()

  if (existing) {
    return existing
  }

  if (!captchaToken?.trim()) {
    throw new Error(
      'Complete the security verification before contributing.'
    )
  }

  const { data, error } =
    await client.auth.signInAnonymously({
      options: {
        captchaToken
      }
    })

  if (error) throw error

  if (!data.session) {
    throw new Error(
      'Unable to establish a visitor session.'
    )
  }

  return data.session
}

// The database is responsible for determining whether
// this visitor has already contributed.
export async function getContributionStatus():
  Promise<ContributionStatus> {

  const session = await getVisitorSession()

  if (!session) {
    return {
      authenticated: false,
      has_contributed: false
    }
  }

  const { data, error } = await requireSupabase()
    .rpc('get_contribution_status')

  if (error) throw error

  if (
    !data ||
    typeof data.authenticated !== 'boolean' ||
    typeof data.has_contributed !== 'boolean'
  ) {
    throw new Error(
      'Invalid contribution status received.'
    )
  }

  return data as ContributionStatus
}
