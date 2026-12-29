import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover",
        secondary: "bg-secondary text-white shadow-xs hover:bg-secondary-hover",
        outline:
          "border border-border bg-surface text-foreground hover:bg-surface-muted hover:border-border-strong",
        ghost: "text-foreground hover:bg-surface-muted",
        soft: "bg-primary-soft text-primary hover:bg-primary/15",
        gold: "bg-gold text-[#1d1709] hover:opacity-90 shadow-xs",
        danger: "bg-danger text-white hover:opacity-90 shadow-xs",
        dangerSoft: "bg-secondary-soft text-danger hover:bg-danger/15",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-6 text-base font-semibold rounded-xl",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export const Button = React.forwardRef(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
