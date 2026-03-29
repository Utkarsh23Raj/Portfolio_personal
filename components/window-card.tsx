"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface WindowCardProps {
  title: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}

export function WindowCard({ title, icon, children, className }: WindowCardProps) {
  return (
    <div className={cn(
      "bg-card rounded-xl border-2 border-foreground/10 shadow-[4px_4px_0_0_rgba(0,0,0,0.08)] overflow-hidden",
      className
    )}>
      <div className="flex items-center gap-2 px-4 py-2.5 bg-secondary/50 border-b border-foreground/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-primary/60" />
          <div className="w-3 h-3 rounded-full bg-accent/60" />
          <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="flex items-center gap-2 ml-2">
          {icon && <span className="text-sm">{icon}</span>}
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
        </div>
      </div>
      <div className="p-5">
        {children}
      </div>
    </div>
  )
}
