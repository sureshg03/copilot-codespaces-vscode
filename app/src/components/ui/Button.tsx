import { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }) {
  return (
    <button
      className={cn('px-4 py-2 rounded-2xl bg-primary text-white hover:opacity-90 transition', className)}
      {...props}
    />
  )
}
