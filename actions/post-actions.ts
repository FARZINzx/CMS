// actions/post-actions.ts
'use server'

import { prisma } from '@/lib/db'
import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

// Zod schema for post validation
const postSchema = z.object({
    title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
    slug: z.string().min(1, 'Slug is required').max(200, 'Slug is too long')
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase with hyphens only'),
    content: z.string().min(1, 'Content is required'),
    published: z.boolean(),
})

export type PostFormData = z.infer<typeof postSchema>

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

export async function updatePost(postId: string, data: PostFormData) {
    const session = await verifySession()

    // 1. Security Check: Must be logged in
    if (!session || !session.userId) {
        redirect('/login')
    }

    // 2. Validate data
    const validationResult = postSchema.safeParse(data)
    if (!validationResult.success) {
        return { 
            success: false, 
            error: validationResult.error.errors[0]?.message || 'Validation failed' 
        }
    }

    // 3. Verify the post exists and belongs to the user
    const existingPost = await prisma.post.findUnique({
        where: { id: postId },
    })

    if (!existingPost) {
        return { success: false, error: 'Post not found' }
    }

    if (existingPost.authorId !== session.userId) {
        return { success: false, error: 'Unauthorized: You can only edit your own posts' }
    }

    // 4. Check if slug is unique (if changed)
    if (data.slug !== existingPost.slug) {
        const slugExists = await prisma.post.findUnique({
            where: { slug: data.slug },
        })
        if (slugExists) {
            return { success: false, error: 'Slug already exists. Please choose a different one.' }
        }
    }

    // 5. Update the post
    try {
        await prisma.post.update({
            where: { id: postId },
            data: {
                title: validationResult.data.title,
                slug: validationResult.data.slug,
                content: validationResult.data.content,
                published: validationResult.data.published,
            },
        })
    } catch (error) {
        console.error("Database Error:", error)
        return { success: false, error: 'Failed to update post' }
    }

    // 6. Revalidate and redirect
    revalidatePath('/posts')
    revalidatePath(`/posts/${postId}`)
    redirect(`/posts/${postId}`)
}