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
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-4 pt-3 pb-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 min-w-0">
          {showBack && (
            <button
              onClick={() => router.back()}
              className="p-1 -ml-1 text-green-600 shrink-0"
              aria-label="뒤로"
            >
              <ChevronLeft size={22} />
            </button>
          )}
          <div className="min-w-0">
            {breadcrumb && (
              <p className="text-[11px] text-slate-400 truncate">{breadcrumb}</p>
            )}
            <h1 className="text-base font-bold text-slate-900 truncate">{title}</h1>
          </div>
        </div>
        {rightElement && <div className="shrink-0 ml-2">{rightElement}</div>}
      </div>
    </header>
  )
}
