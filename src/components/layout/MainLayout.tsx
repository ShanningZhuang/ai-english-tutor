import React from 'react'
import { cn } from '@/lib/utils'

interface MainLayoutProps {
  children: React.ReactNode
  sidebar: React.ReactNode
}

export default function MainLayout({ children, sidebar }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 h-[calc(100vh-3rem)]">
          {/* Main content area - 70% width */}
          <div className={cn(
            "lg:col-span-7",
            "flex flex-col space-y-6",
            "overflow-hidden"
          )}>
            {children}
          </div>

          {/* Sidebar - 30% width */}
          <div className={cn(
            "lg:col-span-3",
            "flex flex-col",
            "overflow-hidden"
          )}>
            {sidebar}
          </div>
        </div>
      </div>
    </div>
  )
}