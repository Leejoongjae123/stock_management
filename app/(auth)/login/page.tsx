'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Package } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    // Mock: 어떤 값이든 입력 시 /home 이동
    if (email && password) {
      router.push('/home')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-6 bg-white">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-10">
        <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center">
          <Package size={32} color="white" />
        </div>
        <div className="text-center">
          <h1 className="text-xl font-bold text-slate-900">창고 물품 관리</h1>
          <p className="text-sm text-slate-500 mt-0.5">물품 현황을 실시간으로 확인하세요</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="w-full flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">이메일</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="example@company.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">비밀번호</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="비밀번호 입력"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
          />
        </div>
        <button
          type="submit"
          className="mt-2 w-full py-3.5 bg-green-600 text-white font-semibold rounded-xl text-sm active:bg-green-700 transition"
        >
          로그인
        </button>
      </form>
    </div>
  )
}
