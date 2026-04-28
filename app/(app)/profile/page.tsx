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
    <div className="px-4 py-5">
      <p className="text-xl font-bold text-slate-900 mb-6">내 정보</p>

      {/* 프로필 카드 */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-4 mb-4">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center shrink-0">
          <User size={26} className="text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-slate-900">{mockUser.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">{mockUser.email}</p>
          <span className={`inline-block mt-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${color}`}>
            {label}
          </span>
        </div>
      </div>

      {/* 권한 안내 */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex gap-3 mb-6">
        <ShieldCheck size={18} className="text-green-600 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-green-800">관리자 권한</p>
          <p className="text-xs text-green-700 mt-0.5 leading-relaxed">
            물건 상태값 변경 및 회사/창고/물건 등록·수정·삭제가 가능합니다.
          </p>
        </div>
      </div>

      {/* 메뉴 */}
      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
        <button className="w-full flex items-center gap-3 px-4 py-4 border-b border-slate-50 active:bg-slate-50 transition">
          <span className="text-sm text-slate-700 flex-1 text-left">앱 정보</span>
          <ChevronRight size={16} className="text-slate-300" />
        </button>
        <button
          onClick={() => router.push('/login')}
          className="w-full flex items-center gap-3 px-4 py-4 active:bg-red-50 transition"
        >
          <LogOut size={16} className="text-red-500" />
          <span className="text-sm text-red-500 flex-1 text-left">로그아웃</span>
        </button>
      </div>
    </div>
  )
}
