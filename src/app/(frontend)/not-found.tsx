import Link from 'next/link'

/**
 * Custom not-found page for the frontend.
 * This renders when `notFound()` is called from any page in the (frontend) route group.
 *
 * Customize this component to match your app's design and provide helpful navigation.
 */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center bg-black px-8 py-16 text-center text-white">
      <h1 className="text-4xl font-semibold tracking-tight">Projet introuvable</h1>
      <p className="mt-4 text-white/70">Cette étude de cas n’existe pas ou n’est plus publiée.</p>
      <Link className="mt-8 border-b border-white pb-1 font-medium" href="/">
        ← Retour au portfolio
      </Link>
    </main>
  )
}
