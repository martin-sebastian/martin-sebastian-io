import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Frame from '../components/Frame.jsx'
import { supabase } from '../lib/supabase.js'

/** Count rows whose status starts with Active. */
function countActive(rows) {
  return rows.filter((row) => row.status.toLowerCase().startsWith('active')).length
}

/** Count rows still marked unverified. */
function countUnverified(rows) {
  return rows.filter((row) => row.status.toLowerCase().includes('unverified')).length
}

/** Pick a badge style for a status label. */
function statusVariant(status) {
  const value = status.toLowerCase()
  if (value.startsWith('active')) return 'default'
  if (value.includes('unverified')) return 'outline'
  return 'secondary'
}

/** Verify the access token, then load seed rows for a signed-in admin. */
async function loadSession() {
  try {
    const { data, error } = await supabase.auth.getClaims()
    if (error || !data?.claims?.email) {
      return { email: null, accounts: null, error: error?.message ?? '' }
    }
    const { accounts } = await import('../data/inventory.js')
    return { email: data.claims.email, accounts, error: '' }
  } catch (err) {
    return { email: null, accounts: null, error: err.message }
  }
}

/** Sign in with email and password. Returns an error message, or an empty string. */
async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  return error?.message ?? ''
}

/** End the current session. */
async function signOut() {
  await supabase.auth.signOut()
}

/** Authenticated usage dashboard. Visitors without a session see the sign-in form. */
export default function Admin() {
  const [ready, setReady] = useState(!supabase)
  const [email, setEmail] = useState(null)
  const [accounts, setAccounts] = useState(null)
  const [sessionError, setSessionError] = useState('')
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const [emailInput, setEmailInput] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (!supabase) return

    let current = true

    /** Apply a verified session to the page. */
    function refresh() {
      loadSession().then((next) => {
        if (!current) return
        setEmail(next.email)
        setAccounts(next.accounts)
        setSessionError(next.error)
        setReady(true)
      })
    }

    refresh()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      refresh()
    })

    return () => {
      current = false
      subscription.unsubscribe()
    }
  }, [])

  /** Submit the sign-in form. */
  async function onSubmit(event) {
    event.preventDefault()
    setFormError('')
    setBusy(true)
    const message = await signIn(emailInput, password)
    setBusy(false)
    if (message) setFormError(message)
  }

  if (!supabase) {
    return (
      <Frame>
        <main className="mx-auto max-w-xl px-6 py-24">
          <Card className="bg-background/75 backdrop-blur-md">
            <CardHeader>
              <CardTitle>Admin</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-start gap-4">
              <p className="text-sm">
                Copy .env.example to .env.local and set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY, then restart the dev server.
              </p>
              <Button variant="outline" asChild>
                <a href="/">Back to the site</a>
              </Button>
            </CardContent>
          </Card>
        </main>
      </Frame>
    )
  }

  if (!ready) {
    return (
      <Frame>
        <main className="px-6 py-24">
          <p>Loading…</p>
        </main>
      </Frame>
    )
  }

  if (!email) {
    return (
      <Frame>
        <main className="mx-auto flex min-h-svh max-w-sm items-center px-6 py-24">
          <Card className="w-full bg-background/75 backdrop-blur-md">
            <CardHeader>
              <CardTitle>Admin</CardTitle>
              <CardDescription>Sign in to view AI account usage.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-4" onSubmit={onSubmit}>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="username"
                    required
                    value={emailInput}
                    onChange={(event) => setEmailInput(event.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
                {formError || sessionError ? (
                  <p className="text-sm text-destructive" role="alert">{formError || sessionError}</p>
                ) : null}
                <Button type="submit" disabled={busy}>
                  {busy ? 'Signing in…' : 'Sign in'}
                </Button>
                <Button variant="outline" asChild>
                  <a href="/">Back to the site</a>
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </Frame>
    )
  }

  const active = countActive(accounts)
  const unverified = countUnverified(accounts)

  return (
    <Frame>
      <header className="border-b border-border/60 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 pr-72">
          <a className="font-medium" href="/">Martin Sebastian</a>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{email}</span>
            <Button variant="outline" type="button" onClick={signOut}>Sign out</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8">
        <div>
          <h1 className="text-2xl font-medium">AI usage</h1>
          <p className="text-sm text-muted-foreground">
            Seed data from the Dec 6, 2026 inventory. Live provider APIs are not connected yet.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Card className="bg-background/75 backdrop-blur-md">
            <CardHeader>
              <CardDescription>Accounts</CardDescription>
              <CardTitle className="text-3xl">{accounts.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-background/75 backdrop-blur-md">
            <CardHeader>
              <CardDescription>Active</CardDescription>
              <CardTitle className="text-3xl">{active}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-background/75 backdrop-blur-md">
            <CardHeader>
              <CardDescription>Unverified</CardDescription>
              <CardTitle className="text-3xl">{unverified}</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <Card className="bg-background/75 backdrop-blur-md">
          <CardContent className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted-foreground">
                <tr>
                  <th className="px-2 py-2 font-medium">Provider</th>
                  <th className="px-2 py-2 font-medium">Account</th>
                  <th className="px-2 py-2 font-medium">Org / team</th>
                  <th className="px-2 py-2 font-medium">Key</th>
                  <th className="px-2 py-2 font-medium">Billing</th>
                  <th className="px-2 py-2 font-medium">Card</th>
                  <th className="px-2 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((row) => (
                  <tr key={row.provider} className="border-t border-border/60">
                    <td className="px-2 py-2">{row.provider}</td>
                    <td className="px-2 py-2">{row.email}</td>
                    <td className="px-2 py-2">{row.org}</td>
                    <td className="px-2 py-2">{row.keyName}</td>
                    <td className="px-2 py-2">{row.billing}</td>
                    <td className="px-2 py-2">{row.card}</td>
                    <td className="px-2 py-2">
                      <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>
    </Frame>
  )
}
