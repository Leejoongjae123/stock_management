'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import { getCompanyById, addWarehouse } from '@/lib/mock-data'

export default function AddWarehousePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const company = getCompanyById(id)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!company) {
    return (
      <div>
        <PageHeader title="창고 추가" breadcrumb="회사" />
        <div className="p-4 text-sm text-zinc-400">회사를 찾을 수 없습니다.</div>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setError('창고 이름을 입력하세요.')
      return
    }
    setLoading(true)
    setError('')
    try {
      addWarehouse(name.trim(), id)
      router.push(`/company/${id}`)
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader title="창고 추가" breadcrumb={company.name} />
      <div className="p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              창고 이름
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="예: C동 창고"
              autoFocus
              className="w-full h-11 px-4 bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-900 transition"
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 active:bg-zinc-950 disabled:opacity-50 transition"
            >
              {loading ? '저장 중...' : '창고 추가'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="w-full h-11 bg-white border border-zinc-300 text-zinc-600 text-sm font-medium hover:border-zinc-900 hover:text-zinc-900 transition"
            >
              취소
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
