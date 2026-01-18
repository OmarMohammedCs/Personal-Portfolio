 
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Eye, EyeOff, Search, X, Check, AlertCircle } from "lucide-react"

// Input variants with comprehensive styling
const inputVariants = cva(
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200",
  {
    variants: {
      variant: {
        default: "border-input",
        ghost: "border-transparent bg-transparent shadow-none",
        filled: "border-transparent bg-muted",
        error: "border-destructive focus-visible:ring-destructive/20",
        success: "border-green-500 focus-visible:ring-green-500/20",
        warning: "border-yellow-500 focus-visible:ring-yellow-500/20",
      },
      size: {
        default: "h-10 px-3 py-2 text-sm",
        sm: "h-8 px-2.5 py-2 text-xs",
        lg: "h-12 px-4 py-3 text-base",
        xl: "h-14 px-5 py-4 text-lg",
      },
      rounded: {
        default: "rounded-md",
        sm: "rounded-sm",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
        none: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
    },
  }
)

type InputVariantProps = Omit<VariantProps<typeof inputVariants>, "size">;

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    InputVariantProps {
  size?: VariantProps<typeof inputVariants>["size"]
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  clearable?: boolean
  onClear?: () => void
  isLoading?: boolean
  isSearch?: boolean
  success?: boolean
  error?: boolean
  helperText?: string
  fullWidth?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    type, 
    variant,
    size,
    rounded,
    startIcon,
    endIcon,
    clearable = false,
    onClear,
    isLoading = false,
    isSearch = false,
    success = false,
    error = false,
    helperText,
    fullWidth = true,
    value,
    onChange,
    disabled,
    ...props 
  }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const [isFocused, setIsFocused] = React.useState(false)
    
    const finalType = type === "password" && showPassword ? "text" : type
    const finalVariant = error ? "error" : success ? "success" : variant
    
    const handleClear = () => {
      if (onClear) {
        onClear()
      } else if (onChange) {
        onChange({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)
      }
    }

    return (
      <div className={cn("flex flex-col gap-1.5", fullWidth && "w-full")}>
        <div className={cn("relative", fullWidth && "w-full")}>
          {/* Start Icon */}
          {startIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {startIcon}
            </div>
          )}

          {/* Input Field */}
          <input
            type={finalType}
            className={cn(
              inputVariants({ variant: finalVariant, size, rounded }),
              startIcon && "pl-10",
              (endIcon || clearable || type === "password" || isSearch) && "pr-10",
              isLoading && "pr-12",
              disabled && "cursor-not-allowed",
              isFocused && "ring-2 ring-ring ring-offset-2",
              className
            )}
            ref={ref}
            value={value}
            onChange={onChange}
            disabled={disabled || isLoading}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />

          {/* End Icon / Clear / Password Toggle */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {/* Loading State */}
            {isLoading && (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}

            {/* Success/Error Icons */}
            {success && !isLoading && (
              <Check className="h-4 w-4 text-green-500" />
            )}
            {error && !isLoading && (
              <AlertCircle className="h-4 w-4 text-destructive" />
            )}

            {/* Search Icon */}
            {isSearch && !value && !isLoading && (
              <Search className="h-4 w-4 text-muted-foreground" />
            )}

            {/* Clear Button */}
            {clearable && value && !disabled && !isLoading && (
              <button
                type="button"
                onClick={handleClear}
                className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear input"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Password Toggle */}
            {type === "password" && !disabled && !isLoading && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            )}

            {/* Custom End Icon */}
            {endIcon && !clearable && !isLoading && type !== "password" && (
              <div className="text-muted-foreground">{endIcon}</div>
            )}
          </div>
        </div>

        {/* Helper Text */}
        {helperText && (
          <p className={cn(
            "text-xs",
            error ? "text-destructive" : 
            success ? "text-green-600 dark:text-green-400" : 
            "text-muted-foreground"
          )}>
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

// Additional specialized input components
export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      {children}
    </div>
  )
)
InputGroup.displayName = "InputGroup"

export { Input, InputGroup, inputVariants }