import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary/90 active:bg-primary/95",
        secondary: "bg-secondary text-gray-900 hover:bg-secondary/80 active:bg-secondary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 active:bg-destructive/95",
        outline: "border border-border bg-surface hover:bg-muted active:bg-muted/80",
        ghost: "hover:bg-muted hover:text-gray-900 active:bg-muted/80",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 min-h-[36px] px-3 min-w-[36px]",
        md: "h-10 min-h-[40px] px-4 py-2 min-w-[40px]",
        lg: "h-11 min-h-[44px] px-8 min-w-[44px]",
        icon: "h-10 w-10 min-h-[40px] min-w-[40px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export default function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}
