"use client"
 
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { X, Check, AlertCircle, Info, Sparkles, Loader2 } from "lucide-react"

// Badge variants with extensive styling options
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Solid variants
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        success: "border-transparent bg-green-500 text-white hover:bg-green-600",
        warning: "border-transparent bg-yellow-500 text-white hover:bg-yellow-600",
        info: "border-transparent bg-blue-500 text-white hover:bg-blue-600",
        premium: "border-transparent bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90",
        
        // Outline variants
        outline: "text-foreground",
        "outline-primary": "border-primary text-primary hover:bg-primary/10",
        "outline-secondary": "border-secondary text-secondary-foreground hover:bg-secondary/10",
        "outline-destructive": "border-destructive text-destructive hover:bg-destructive/10",
        "outline-success": "border-green-500 text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950",
        "outline-warning": "border-yellow-500 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-950",
        "outline-info": "border-blue-500 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950",
        
        // Subtle variants
        subtle: "border-transparent bg-opacity-10",
        "subtle-primary": "bg-primary/10 text-primary hover:bg-primary/20",
        "subtle-secondary": "bg-secondary/50 text-secondary-foreground hover:bg-secondary/80",
        "subtle-destructive": "bg-destructive/10 text-destructive hover:bg-destructive/20",
        "subtle-success": "bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20",
        "subtle-warning": "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-500/20",
        "subtle-info": "bg-blue-500/10 text-blue-700 dark:text-blue-400 hover:bg-blue-500/20",
        
        // Gradient variants
        gradient: "border-transparent bg-gradient-to-r from-primary to-blue-600 text-white",
        "gradient-success": "border-transparent bg-gradient-to-r from-green-500 to-emerald-600 text-white",
        "gradient-warning": "border-transparent bg-gradient-to-r from-yellow-500 to-orange-600 text-white",
        "gradient-destructive": "border-transparent bg-gradient-to-r from-red-500 to-pink-600 text-white",
      },
      size: {
        xs: "px-2 py-0.5 text-[10px]",
        sm: "px-2.5 py-0.5 text-xs",
        default: "px-3 py-0.5 text-sm",
        lg: "px-3.5 py-1 text-base",
        xl: "px-4 py-1.5 text-lg",
      },
      rounded: {
        default: "rounded-full",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        none: "rounded-none",
      },
      animation: {
        none: "",
        pulse: "animate-pulse",
        bounce: "animate-bounce",
        ping: "animate-ping",
      },
      interactive: {
        true: "cursor-pointer transition-all duration-200 active:scale-95",
        false: "",
      },
    },
    compoundVariants: [
      // Subtle variants with colors
      {
        variant: "subtle-primary",
        className: "border-transparent bg-primary/10 text-primary hover:bg-primary/20",
      },
      {
        variant: "subtle-success",
        className: "border-transparent bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20",
      },
      {
        variant: "subtle-warning",
        className: "border-transparent bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-500/20",
      },
      {
        variant: "subtle-info",
        className: "border-transparent bg-blue-500/10 text-blue-700 dark:text-blue-400 hover:bg-blue-500/20",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
      animation: "none",
      interactive: false,
    },
  }
)

// Icon mapping for badge variants
const variantIcons = {
  default: null,
  secondary: null,
  destructive: AlertCircle,
  success: Check,
  warning: AlertCircle,
  info: Info,
  premium: Sparkles,
  outline: null,
  "outline-primary": null,
  "outline-secondary": null,
  "outline-destructive": AlertCircle,
  "outline-success": Check,
  "outline-warning": AlertCircle,
  "outline-info": Info,
  subtle: null,
  "subtle-primary": null,
  "subtle-secondary": null,
  "subtle-destructive": AlertCircle,
  "subtle-success": Check,
  "subtle-warning": AlertCircle,
  "subtle-info": Info,
  gradient: Sparkles,
  "gradient-success": Check,
  "gradient-warning": AlertCircle,
  "gradient-destructive": AlertCircle,
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Optional icon to display before the badge text
   */
  icon?: React.ReactNode
  /**
   * Optional icon to display after the badge text
   */
  endIcon?: React.ReactNode
  /**
   * Shows a close button and calls onClose when clicked
   */
  closable?: boolean
  /**
   * Callback when close button is clicked
   */
  onClose?: () => void
  /**
   * Shows a loading spinner
   */
  loading?: boolean
  /**
   * Shows a count indicator
   */
  count?: number
  /**
   * Maximum count to show before showing count+
   */
  maxCount?: number
  /**
   * Shows a dot indicator instead of text
   */
  dot?: boolean
  /**
   * Color of the dot (only works with dot variant)
   */
  dotColor?: string
  /**
   * Makes the badge clickable
   */
  onClick?: () => void
  /**
   * Badge text content
   */
  children?: React.ReactNode
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({
    className,
    variant,
    size,
    rounded,
    animation,
    interactive,
    icon,
    endIcon,
    closable = false,
    onClose,
    loading = false,
    count,
    maxCount = 99,
    dot = false,
    dotColor,
    onClick,
    children,
    ...props
  }, ref) => {
    const [isVisible, setIsVisible] = React.useState(true)
    
    // Get the appropriate icon for the variant
    const VariantIcon = variant ? variantIcons[variant] : null
    
    // Handle close button click
    const handleClose = (e: React.MouseEvent) => {
      e.stopPropagation()
      if (onClose) {
        onClose()
      }
      setIsVisible(false)
    }
    
    // Handle badge click
    const handleClick = () => {
      if (onClick && interactive) {
        onClick()
      }
    }
    
    // Format count display
    const displayCount = count !== undefined 
      ? count > maxCount ? `${maxCount}+` : count
      : null
    
    // If badge is closed, don't render
    if (closable && !isVisible) {
      return null
    }
    
    // If it's a dot badge
    if (dot) {
      return (
        <div
          ref={ref}
          className={cn(
            "relative inline-flex",
            className
          )}
          {...props}
        >
          {children}
          <span
            className={cn(
              "absolute -top-1 -right-1 h-2 w-2 rounded-full border-2 border-background",
              dotColor || "bg-destructive"
            )}
            style={dotColor ? { backgroundColor: dotColor } : undefined}
          />
        </div>
      )
    }
    
    // If it's a count badge
    if (count !== undefined && !children) {
      return (
        <div
          ref={ref}
          className={cn(
            badgeVariants({ 
              variant: count === 0 ? "secondary" : variant,
              size,
              rounded,
              animation,
              interactive: !!onClick,
            }),
            "min-w-[20px] h-5 flex items-center justify-center",
            count === 0 && "opacity-50",
            className
          )}
          onClick={handleClick}
          {...props}
        >
          {loading ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            displayCount
          )}
        </div>
      )
    }
    
    // Regular badge
    return (
      <div
        ref={ref}
        className={cn(
          badgeVariants({ variant, size, rounded, animation, interactive: interactive || !!onClick }),
          onClick && "cursor-pointer",
          className
        )}
        onClick={handleClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={(e) => {
          if (onClick && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault()
            handleClick()
          }
        }}
        {...props}
      >
        {/* Loading spinner */}
        {loading && (
          <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
        )}
        
        {/* Start Icon */}
        {!loading && icon && (
          <span className="mr-1.5 flex items-center">{icon}</span>
        )}
        
        {/* Variant Icon (if no custom icon provided) */}
        {!loading && !icon && VariantIcon && (
          <VariantIcon className="mr-1.5 h-3 w-3" />
        )}
        
        {/* Badge Content */}
        <span className={cn(
          "whitespace-nowrap",
          (icon || VariantIcon || endIcon || closable) && "mx-1"
        )}>
          {children}
        </span>
        
        {/* End Icon */}
        {endIcon && !closable && (
          <span className="ml-1.5 flex items-center">{endIcon}</span>
        )}
        
        {/* Close Button */}
        {closable && (
          <button
            type="button"
            onClick={handleClose}
            className="ml-1.5 flex h-3 w-3 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            aria-label="Close badge"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        )}
      </div>
    )
  }
)
Badge.displayName = "Badge"

// Badge Group Component
interface BadgeGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  gap?: "xs" | "sm" | "md" | "lg"
  wrap?: boolean
}

const BadgeGroup = React.forwardRef<HTMLDivElement, BadgeGroupProps>(
  ({ className, children, gap = "sm", wrap = true, ...props }, ref) => {
    const gapClasses = {
      xs: "gap-1",
      sm: "gap-2",
      md: "gap-3",
      lg: "gap-4",
    }
    
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-wrap items-center",
          gapClasses[gap],
          wrap ? "flex-wrap" : "flex-nowrap overflow-x-auto",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
BadgeGroup.displayName = "BadgeGroup"

// Badge with Avatar Component
interface BadgeWithAvatarProps extends BadgeProps {
  avatar?: React.ReactNode
  avatarPosition?: "left" | "right"
}

const BadgeWithAvatar = React.forwardRef<HTMLDivElement, BadgeWithAvatarProps>(
  ({ 
    className, 
    avatar, 
    avatarPosition = "left", 
    children, 
    variant = "outline",
    ...props 
  }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm",
          className
        )}
        {...props}
      >
        {avatarPosition === "left" && avatar}
        <span>{children}</span>
        {avatarPosition === "right" && avatar}
      </div>
    )
  }
)
BadgeWithAvatar.displayName = "BadgeWithAvatar"

export { Badge, BadgeGroup, BadgeWithAvatar, badgeVariants }