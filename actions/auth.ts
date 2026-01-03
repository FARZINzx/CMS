'use server'

import { z } from 'zod'
import { prisma } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { createSession } from '@/lib/session'
import { redirect } from 'next/navigation'

// 1. Define the validation schema
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1)
})

export async function login(prevState: any, formData: FormData) {
    // 2. Validate inputs
    const result = loginSchema.safeParse(Object.fromEntries(formData))

    if (!result.success) {
        return { error: 'Invalid email or password' }
    }

    const { email, password } = result.data

    // 3. Find user in DB
    const user = await prisma.user.findUnique({
        where: { email },
    })

    if (!user) {
        return { error: 'Invalid email or password' }
    }

    // 4. Check password
    const validPassword = await bcrypt.compare(password, user.password)

    if (!validPassword) {
        return { error: 'Invalid email or password' }
    }

    // 5. Create Session & Redirect
    await createSession(user.id, user.role)
    redirect('/dashboard')
}

