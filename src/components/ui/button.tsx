import * as React from "react"
import { cn } from "@/lib/utils"
// Using standard button for simple cases, could use Base UI Button if complex interactions needed

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "gold";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    // If asChild is used and we don't have Radix Slot, we just use a regular button or a custom slot. 
    // For simplicity, we assume no asChild for now, or you'd use a custom Slot implementation.
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          {
            "bg-brand-navy text-white shadow hover:bg-brand-navy/90": variant === "default",
            "border border-brand-navy/20 bg-transparent text-brand-navy hover:bg-brand-gray-light hover:text-brand-navy": variant === "outline",
            "hover:bg-brand-gray-light text-brand-navy": variant === "ghost",
            "text-brand-gold underline-offset-4 hover:underline": variant === "link",
            "bg-brand-gold text-white shadow hover:bg-brand-gold-light": variant === "gold",
            "h-10 px-6 py-2": size === "default",
            "h-8 rounded-md px-3 text-xs": size === "sm",
            "h-12 rounded-md px-8 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
