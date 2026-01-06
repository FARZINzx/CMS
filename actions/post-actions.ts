// actions/post-actions.ts
'use server'

import { prisma } from '@/lib/db'
import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createPost(formData: FormData) {
    const session = await verifySession()

    // 1. Security Check: Must be logged in
    if (!session || !session.userId) {
        redirect('/login')
    }

    // 2. Extract Data
    const title = formData.get('title') as string
    const slug = formData.get('slug') as string
    const content = formData.get('content') as string

    // 3. Save to DB
    try {
        await prisma.post.create({
            data: {
                title,
                slug, // Note: In a real app, you should ensure slugs are unique!
                content,
                authorId: session.userId as string,
                published: true
            }
        })
    } catch (error) {
        console.error("Database Error:", error)
        // You could return an error state here if you wanted
        return
    }

    // 4. Redirect to the list of posts (which we will build later)
    revalidatePath('/dashboard') // Refresh data
    redirect('/dashboard')
}