import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { AuthService } from '@/lib/auth'
import { LoginRequest } from '@/types/auth'

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json()
    
    const user = await prisma.user.findUnique({
      where: { email: body.email }
    })

    if (!user || !(await AuthService.comparePassword(body.password, user.password))) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const token = AuthService.generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId || undefined
    })

    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      user: userWithoutPassword,
      token
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}