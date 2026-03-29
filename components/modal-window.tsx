"use client"

import React from "react"

import { X } from "lucide-react"

interface ModalWindowProps {
  title: string
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export function ModalWindow({ title, isOpen, onClose, children }: ModalWindowProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      />
      <div className="relative w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.4)] animate-in fade-in slide-in-from-top-12 duration-500 ease-out">
        {/* Window Title Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/20 bg-white/5 rounded-t-lg">
          <span className="text-sm font-medium text-white/80">{title}</span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-white/60" />
          </button>
        </div>
        {/* Window Content */}
        <div className="p-5 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  )
}
