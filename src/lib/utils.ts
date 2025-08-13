import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function blockActionsInputNumber(e: any) {
  const isDigit = /^[0-9]$/.test(e.key)
  const allowed = ['Backspace', 'Tab', 'Delete', 'ArrowLeft', 'ArrowRight']

  if (!isDigit && !allowed.includes(e.key)) {
    e.preventDefault()
  }
}
