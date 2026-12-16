import { lazy, Suspense } from 'react'

const Home = lazy(() => import('./pages/Home.jsx'))
const Admin = lazy(() => import('./pages/Admin.jsx'))

/** Serve the portfolio at / and the dashboard at /admin. */
export default function App() {
  const admin = window.location.pathname.replace(/\/$/, '') === '/admin'
  const Page = admin ? Admin : Home

  return (
    <Suspense fallback={<main className="px-6 py-16"><p>Loading…</p></main>}>
      <Page />
    </Suspense>
  )
}
