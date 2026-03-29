"use client"

import React from "react"

import { useState } from "react"

interface DesktopIconProps {
  icon: React.ReactNode
  label: string
  onClick?: () => void
}

export function DesktopIcon({ icon, label, onClick }: DesktopIconProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col items-center gap-2 p-3 rounded-lg transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 group"
    >
      <div
        className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-xl transition-transform duration-200 ${
          isHovered ? "scale-110" : ""
        }`}
      >
        {icon}
      </div>
      <span className="text-sm text-white/90 font-medium group-hover:text-[#7ec8e3] transition-colors">
        {label}
      </span>
    </button>
  )
}
