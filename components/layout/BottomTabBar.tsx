'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, User } from 'lucide-react'

const tabs = [
  { href: '/home', label: '홈', Icon: Home },
  { href: '/search', label: '검색', Icon: Search },
  { href: '/profile', label: '내 정보', Icon: User },
]

export default function BottomTabBar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/home') {
      return pathname === '/home' || pathname.startsWith('/company') || pathname.startsWith('/warehouse') || pathname.startsWith('/item')
    }
    return pathname === href
  }

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-zinc-200 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex h-14">
        {tabs.map(({ href, label, Icon }) => {
          const active = isActive(href)
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 relative"
            >
              <span className={active ? 'text-zinc-900' : 'text-zinc-400'}>
                <Icon size={20} strokeWidth={active ? 2 : 1.5} />
              </span>
              <span className={`text-[10px] font-medium ${active ? 'text-zinc-900' : 'text-zinc-400'}`}>
                {label}
              </span>
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-zinc-900 rounded-full" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
