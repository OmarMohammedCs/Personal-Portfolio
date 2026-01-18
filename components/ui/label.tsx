 
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Label variants with different styles
const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
      variant: {
        default: "text-foreground",
        subtle: "text-muted-foreground",
        error: "text-destructive",
        success: "text-green-600 dark:text-green-400",
      },
      size: {
        default: "text-sm",
        sm: "text-xs",
        lg: "text-base",
        xl: "text-lg",
      },
      weight: {
        default: "font-medium",
        normal: "font-normal",
        semibold: "font-semibold",
        bold: "font-bold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      weight: "default",
    },
  }
)

export interface LabelProps
  extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>,
    VariantProps<typeof labelVariants> {
  required?: boolean
  disabled?: boolean
  tooltip?: string
}

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ 
  className, 
  variant, 
  size, 
  weight, 
  required = false,
  disabled = false,
  tooltip,
  children,
  ...props 
}, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      labelVariants({ variant, size, weight }),
      disabled && "cursor-not-allowed opacity-50",
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-1">
      {children}
      {required && (
        <span className="text-destructive ml-0.5" aria-hidden="true">*</span>
      )}
      {tooltip && (
        <span className="ml-1 text-xs text-muted-foreground" title={tooltip}>
          (ℹ)
        </span>
      )}
    </div>
  </LabelPrimitive.Root>
))
Label.displayName = LabelPrimitive.Root.displayName

export { Label }