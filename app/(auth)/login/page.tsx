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
    if (email && password) {
      router.push('/home')
    }
  }

  return (
    <div className="min-h-dvh bg-zinc-100 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-zinc-200 px-6 pt-12 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
            <Package size={20} color="white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-zinc-900 tracking-tight">창고 물품 관리</h1>
            <p className="text-xs text-zinc-500">Warehouse Inventory</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">로그인</h2>
          <p className="text-sm text-zinc-500 mt-1">계정 정보를 입력하세요</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">이메일</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="example@company.com"
              className="w-full px-4 py-3 bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-900 focus:ring-0 transition"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="비밀번호 입력"
              className="w-full px-4 py-3 bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-900 focus:ring-0 transition"
            />
          </div>
          <button
            type="submit"
            className="mt-2 w-full py-3.5 bg-zinc-900 text-white text-sm font-semibold tracking-tight hover:bg-zinc-800 active:bg-zinc-950 transition"
          >
            로그인
          </button>
        </form>
      </div>
    </div>
  )
}
