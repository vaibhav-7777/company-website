import { type ClassValue, clsx } from 'clsx'
import { NextRequest } from 'next/server'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function getToken(request: NextRequest): string | null {
  return request.headers.get('authorization')?.replace('Bearer ', '') || null
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US').format(new Date(date))
}