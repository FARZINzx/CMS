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

    // 4. Redirect to the list of posts
    revalidatePath('/posts') // Refresh data
    redirect('/posts')
}

export async function deletePost(postId: string) {
    const session = await verifySession()

    // 1. Security Check: Must be logged in
    if (!session || !session.userId) {
        redirect('/login')
    }

    // 2. Verify the post belongs to the user
    const post = await prisma.post.findUnique({
        where: { id: postId },
    })

    if (!post) {
        throw new Error('Post not found')
    }

    if (post.authorId !== session.userId) {
        throw new Error('Unauthorized: You can only delete your own posts')
    }

    // 3. Delete the post
    try {
        await prisma.post.delete({
            where: { id: postId },
        })
    } catch (error) {
        console.error("Database Error:", error)
        throw new Error('Failed to delete post')
    }

    // 4. Revalidate the posts page
    revalidatePath('/posts')
}