import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
    const session = await verifySession()

    if (!session) return redirect('/login')

    return (
        <div className="p-10">
            <h1 className="text-4xl font-bold text-green-600">Login Successful!</h1>
            <div className="mt-6 border p-4 rounded bg-gray-50 text-black">
                <p><strong>User ID:</strong> {session.userId as string}</p>
                <p><strong>Role:</strong> {session.role as string}</p>
            </div>
            <p className="mt-4 text-gray-600">
                This page is protected. If you delete your cookies, you will be kicked out.
            </p>
        </div>
    )
}