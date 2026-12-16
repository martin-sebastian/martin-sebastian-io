import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Frame from '../components/Frame.jsx'

/** Public root page. Billing and account details stay on /admin. */
export default function Home() {
  return (
    <Frame>
      <main className="mx-auto flex min-h-svh max-w-xl items-center px-6 py-24">
        <Card className="w-full bg-background/70 backdrop-blur-md px-3 py-8">
          <CardHeader>
            <CardDescription>martinsebastian.io</CardDescription>
            <CardTitle className="text-3xl">Martin Sebastian</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-start gap-4">
            <p className="text-muted-foreground">
              Portfolio at the site root. The usage dashboard is signed in at /admin.
            </p>
            <Button asChild>
              <a href="/admin">Admin</a>
            </Button>
          </CardContent>
        </Card>
      </main>
    </Frame>
  )
}


