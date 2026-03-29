import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface LinkButtonProps {
  href: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}

export function LinkButton({ href, icon, children, className }: LinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary/60 hover:bg-secondary",
        "border border-foreground/5 transition-all duration-200",
        "hover:translate-x-1 hover:shadow-md group",
        className
      )}
    >
      {icon && (
        <span className="text-lg text-primary group-hover:scale-110 transition-transform">
          {icon}
        </span>
      )}
      <span className="font-medium text-foreground">{children}</span>
    </a>
  )
}
