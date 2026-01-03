import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function ProtectedLayout({
                                                  children,
                                              }: {
    children: React.ReactNode
}) {
    const session = await verifySession()

    // Double check: If no session, kick them out
    // (Middleware does this too, but this is a safety net)
    if (!session) redirect('/login')

    return (
        <div className="flex min-h-screen">
            {/* Sidebar - Visual only for now */}
            <aside className="w-64 bg-gray-900 text-white p-4">
                <h2 className="text-xl font-bold mb-6">CMS Panel</h2>
                <nav className="space-y-2">
                    <a href="/dashboard" className="block p-2 hover:bg-gray-800 rounded">Dashboard</a>
                    <a href="/posts" className="block p-2 hover:bg-gray-800 rounded">My Posts</a>
                    <form action="/api/auth/logout" method="POST">
                        {/* We will build logout later */}
                        <button className="text-red-400 mt-4 text-sm">Logout</button>
                    </form>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 bg-gray-50 p-8">
                {children}
            </main>
        </div>
    )
}