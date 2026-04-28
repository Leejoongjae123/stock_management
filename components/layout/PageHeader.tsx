'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'

interface PageHeaderProps {
  title: string
  breadcrumb?: string
  showBack?: boolean
  rightElement?: React.ReactNode
}

export default function PageHeader({ title, breadcrumb, showBack = true, rightElement }: PageHeaderProps) {
  const router = useRouter()
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-200 px-4 h-12 flex items-center">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-1 min-w-0">
          {showBack && (
            <button
              onClick={() => router.back()}
              className="p-1 -ml-1 text-zinc-600 shrink-0 active:text-zinc-900"
              aria-label="뒤로"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          <div className="min-w-0">
            {breadcrumb && (
              <p className="text-[10px] text-zinc-500 truncate leading-none">{breadcrumb}</p>
            )}
            <h1 className="text-sm font-bold text-zinc-900 truncate tracking-tight leading-tight">{title}</h1>
          </div>
        </div>
        {rightElement && <div className="shrink-0 ml-2">{rightElement}</div>}
      </div>
    </header>
  )
}
