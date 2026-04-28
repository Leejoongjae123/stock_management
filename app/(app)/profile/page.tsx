// app/(app)/profile/page.tsx
'use client'

import { useRouter } from 'next/navigation'
import { User, LogOut, ChevronRight, ShieldCheck } from 'lucide-react'

const mockUser = {
  name: '홍길동',
  email: 'hong@company.com',
  role: '관리자' as const,
}

const roleConfig = {
  '관리자': { label: '내부 관리자', color: 'text-green-700 bg-green-100' },
  '영업사원': { label: '영업사원', color: 'text-blue-700 bg-blue-100' },
  '초대된 사용자': { label: '초대된 사용자', color: 'text-purple-700 bg-purple-100' },
}

export default function ProfilePage() {
  const router = useRouter()
  const { label, color } = roleConfig[mockUser.role]

  return (
    <div className="bg-white border-b border-zinc-200">
      {/* 프로필 헤더 */}
      <div className="px-4 pt-6 pb-5">
        <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-4">내 정보</p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center shrink-0">
            <User size={22} className="text-zinc-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-base font-bold text-zinc-900 tracking-tight">{mockUser.name}</p>
            <p className="text-xs text-zinc-500 mt-0.5">{mockUser.email}</p>
            <span className={`inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 ${color}`}>
              {label}
            </span>
          </div>
        </div>
      </div>

      {/* 권한 안내 */}
      <div className="mx-4 mb-4 p-3 bg-zinc-50 border border-zinc-200 flex gap-3">
        <ShieldCheck size={16} className="text-zinc-600 mt-0.5 shrink-0" />
        <div>
          <p className="text-xs font-semibold text-zinc-800">관리자 권한</p>
          <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
            물건 상태값 변경 및 회사/창고/물건 등록·수정·삭제가 가능합니다.
          </p>
        </div>
      </div>

      {/* 메뉴 */}
      <div className="border-t border-zinc-200">
        <button className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 active:bg-zinc-50 transition">
          <span className="text-sm text-zinc-700 flex-1 text-left">앱 정보</span>
          <ChevronRight size={15} className="text-zinc-400" />
        </button>
        <button
          onClick={() => router.push('/login')}
          className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-zinc-50 transition"
        >
          <LogOut size={15} className="text-zinc-400" />
          <span className="text-sm text-zinc-500 flex-1 text-left">로그아웃</span>
        </button>
      </div>
    </div>
  )
}
