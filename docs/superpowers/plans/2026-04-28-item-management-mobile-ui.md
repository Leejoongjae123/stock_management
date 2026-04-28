# 창고 물품 관리 앱 — 모바일 UI 목업 구현 플랜

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

> **IMPORTANT:** Before writing any Next.js code, read `node_modules/next/dist/docs/01-app/` for current API conventions. Next.js 16 may differ from your training data.

**Goal:** 창고 물품 관리 앱의 모바일 퍼스트 UI를 Next.js + Tailwind v4로 구현한다. Mock 데이터 사용, 실제 API 없음.

**Architecture:** App Router route groups — `(auth)` 로그인, `(app)` 바텀 탭 레이아웃 앱 셸. 인터랙티브 화면(필터, 검색)은 `'use client'` 클라이언트 컴포넌트. 데이터는 `lib/mock-data.ts`에서 직접 import.

**Tech Stack:** Next.js 16.2.4, React 19, TypeScript, Tailwind v4, lucide-react, vitest (유틸 함수 테스트용)

---

## 파일 구조 (전체)

```
lib/
├── mock-data.ts           # 타입 정의 + 목 데이터
└── item-utils.ts          # 필터/검색 순수 함수

components/
├── layout/
│   ├── BottomTabBar.tsx   # 바텀 탭 (usePathname 사용, 클라이언트)
│   └── PageHeader.tsx     # 뒤로가기 + 브레드크럼
├── item/
│   ├── StatusBadge.tsx    # 상태 배지 (보관중/출고예정/수리중)
│   ├── StatusFilterChips.tsx  # 필터 칩 그룹 (클라이언트)
│   └── ItemRow.tsx        # 물건 목록 행
├── company/
│   └── CompanyCard.tsx
└── warehouse/
    └── WarehouseCard.tsx

app/
├── layout.tsx             # 루트 레이아웃 (viewport 메타 포함)
├── globals.css            # 모바일 리셋 + 그린 테마
├── page.tsx               # /login 리다이렉트
├── (auth)/
│   └── login/page.tsx     # 로그인 화면
└── (app)/
    ├── layout.tsx         # 바텀 탭 앱 셸
    ├── home/page.tsx      # 회사 목록
    ├── company/[id]/page.tsx   # 창고 목록
    ├── warehouse/[id]/page.tsx # 물건 목록 (클라이언트, 필터)
    ├── item/[id]/page.tsx # 물건 상세
    ├── search/page.tsx    # 검색 (클라이언트)
    └── profile/page.tsx   # 내 정보

__tests__/
└── item-utils.test.ts     # 필터/검색 유틸 테스트
```

---

## Task 1: 패키지 설치 및 프로젝트 설정

**Files:**
- Modify: `package.json`
- Modify: `.gitignore`
- Create: `vitest.config.ts`

- [ ] **Step 1: lucide-react 및 vitest 설치**

```bash
npm install lucide-react
npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom
```

Expected: `node_modules/lucide-react` 디렉토리 생성됨

- [ ] **Step 2: vitest.config.ts 생성**

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
  },
})
```

- [ ] **Step 3: vitest.setup.ts 생성**

```typescript
// vitest.setup.ts
import '@testing-library/jest-dom'
```

- [ ] **Step 4: package.json에 test 스크립트 추가**

`package.json`의 `scripts`에 추가:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: .gitignore에 .superpowers 추가**

`.gitignore` 파일 끝에 추가:
```
.superpowers/
```

- [ ] **Step 6: 설치 확인**

```bash
npx vitest run --reporter=verbose 2>&1 | head -5
```
Expected: "No test files found" 또는 정상 실행 메시지 (오류 없음)

- [ ] **Step 7: 커밋**

```bash
git add package.json package-lock.json vitest.config.ts vitest.setup.ts .gitignore
git commit -m "chore: add lucide-react and vitest test setup"
```

---

## Task 2: Mock 데이터 및 타입 정의

**Files:**
- Create: `lib/mock-data.ts`

- [ ] **Step 1: lib/mock-data.ts 생성**

```typescript
// lib/mock-data.ts

export type ItemStatus = '보관중' | '출고예정' | '수리중'

export interface Item {
  id: string
  name: string
  brand: string
  location: string
  status: ItemStatus
  uniqueCode: string
  memo?: string
  photoUrl?: string
  inboundDate: string
  warehouseId: string
}

export interface Warehouse {
  id: string
  name: string
  companyId: string
}

export interface Company {
  id: string
  name: string
}

export const companies: Company[] = [
  { id: 'c1', name: '삼성전자 물류센터' },
  { id: 'c2', name: 'LG 서비스센터' },
  { id: 'c3', name: '현대중공업' },
]

export const warehouses: Warehouse[] = [
  { id: 'w1', name: 'A동 창고', companyId: 'c1' },
  { id: 'w2', name: 'B동 창고', companyId: 'c1' },
  { id: 'w3', name: '외부 야적장', companyId: 'c1' },
  { id: 'w4', name: '1호 창고', companyId: 'c2' },
  { id: 'w5', name: '2호 창고', companyId: 'c2' },
  { id: 'w6', name: '메인 창고', companyId: 'c3' },
]

export const items: Item[] = [
  { id: 'i1', name: '레이저 커터', brand: 'Samsung', location: 'A-1', status: '보관중', uniqueCode: 'LC001', inboundDate: '2025-03-12', warehouseId: 'w1' },
  { id: 'i2', name: '용접기 MIG-500', brand: 'Lincoln Electric', location: 'B-3', status: '출고예정', uniqueCode: 'WM002', memo: '2026년 4월 말 출고 예정. 현장 담당자 확인 필요.', inboundDate: '2025-01-08', warehouseId: 'w1' },
  { id: 'i3', name: '드릴 프레스', brand: 'Bosch', location: 'A-4', status: '수리중', uniqueCode: 'DR003', memo: '모터 과열 수리 중', inboundDate: '2024-11-20', warehouseId: 'w1' },
  { id: 'i4', name: '에어 컴프레서', brand: 'Atlas Copco', location: 'A-2', status: '보관중', uniqueCode: 'AC004', inboundDate: '2025-02-14', warehouseId: 'w1' },
  { id: 'i5', name: 'CNC 밀링머신', brand: 'Haas', location: 'C-1', status: '보관중', uniqueCode: 'CM005', inboundDate: '2025-04-01', warehouseId: 'w1' },
  { id: 'i6', name: '유압 프레스', brand: 'Parker', location: 'D-2', status: '출고예정', uniqueCode: 'HP006', memo: '다음 주 A현장 출고', inboundDate: '2024-09-15', warehouseId: 'w2' },
  { id: 'i7', name: '산소 절단기', brand: 'Victor', location: 'A-1', status: '보관중', uniqueCode: 'OC007', inboundDate: '2025-01-22', warehouseId: 'w2' },
  { id: 'i8', name: '전동 지게차', brand: 'Toyota', location: 'E-1', status: '수리중', uniqueCode: 'FL008', memo: '배터리 교체 대기', inboundDate: '2024-06-10', warehouseId: 'w2' },
  { id: 'i9', name: '발전기 30kW', brand: 'Cummins', location: 'F-1', status: '보관중', uniqueCode: 'GN009', inboundDate: '2025-03-30', warehouseId: 'w3' },
  { id: 'i10', name: '이동식 크레인', brand: 'Liebherr', location: 'F-2', status: '보관중', uniqueCode: 'CR010', inboundDate: '2025-02-05', warehouseId: 'w3' },
  { id: 'i11', name: '레이저 레벨기', brand: 'Leica', location: 'A-1', status: '보관중', uniqueCode: 'LL011', inboundDate: '2025-04-10', warehouseId: 'w4' },
  { id: 'i12', name: '전동 공구세트', brand: 'DeWalt', location: 'B-1', status: '출고예정', uniqueCode: 'PT012', memo: '부산 현장 출고 예정', inboundDate: '2025-03-01', warehouseId: 'w4' },
]

export function getCompanyById(id: string): Company | undefined {
  return companies.find(c => c.id === id)
}

export function getWarehouseById(id: string): Warehouse | undefined {
  return warehouses.find(w => w.id === id)
}

export function getWarehousesByCompany(companyId: string): Warehouse[] {
  return warehouses.filter(w => w.companyId === companyId)
}

export function getItemsByWarehouse(warehouseId: string): Item[] {
  return items.filter(i => i.warehouseId === warehouseId)
}

export function getItemById(id: string): Item | undefined {
  return items.find(i => i.id === id)
}

export function getItemCountByStatus(warehouseId: string) {
  const warehouseItems = getItemsByWarehouse(warehouseId)
  return {
    total: warehouseItems.length,
    보관중: warehouseItems.filter(i => i.status === '보관중').length,
    출고예정: warehouseItems.filter(i => i.status === '출고예정').length,
    수리중: warehouseItems.filter(i => i.status === '수리중').length,
  }
}
```

- [ ] **Step 2: 커밋**

```bash
git add lib/mock-data.ts
git commit -m "feat: add mock data and type definitions"
```

---

## Task 3: 필터/검색 유틸 + 테스트

**Files:**
- Create: `lib/item-utils.ts`
- Create: `__tests__/item-utils.test.ts`

- [ ] **Step 1: 실패 테스트 먼저 작성**

```typescript
// __tests__/item-utils.test.ts
import { describe, it, expect } from 'vitest'
import { filterItems, searchItems } from '../lib/item-utils'
import type { Item } from '../lib/mock-data'

const mockItems: Item[] = [
  { id: '1', name: '레이저 커터', brand: 'Samsung', location: 'A-1', status: '보관중', uniqueCode: 'LC001', inboundDate: '2025-01-01', warehouseId: 'w1' },
  { id: '2', name: '용접기', brand: 'Lincoln', location: 'B-2', status: '출고예정', uniqueCode: 'WM002', memo: '출고 예정', inboundDate: '2025-02-01', warehouseId: 'w1' },
  { id: '3', name: '드릴', brand: 'Bosch', location: 'A-3', status: '수리중', uniqueCode: 'DR003', inboundDate: '2025-03-01', warehouseId: 'w1' },
]

describe('filterItems', () => {
  it('전체 반환 — status가 null이면 모든 아이템 반환', () => {
    expect(filterItems(mockItems, null)).toHaveLength(3)
  })

  it('보관중만 반환', () => {
    const result = filterItems(mockItems, '보관중')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('출고예정만 반환', () => {
    const result = filterItems(mockItems, '출고예정')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('수리중만 반환', () => {
    const result = filterItems(mockItems, '수리중')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('3')
  })
})

describe('searchItems', () => {
  it('빈 쿼리 — 모든 아이템 반환', () => {
    expect(searchItems(mockItems, '')).toHaveLength(3)
  })

  it('기구명으로 검색', () => {
    const result = searchItems(mockItems, '레이저')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('브랜드명으로 검색', () => {
    const result = searchItems(mockItems, 'bosch')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('3')
  })

  it('고유번호로 검색', () => {
    const result = searchItems(mockItems, 'WM002')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('메모로 검색', () => {
    const result = searchItems(mockItems, '출고 예정')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('대소문자 구분 없이 검색', () => {
    const result = searchItems(mockItems, 'samsung')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })
})
```

- [ ] **Step 2: 테스트 실패 확인**

```bash
npx vitest run __tests__/item-utils.test.ts 2>&1 | tail -10
```
Expected: `Cannot find module '../lib/item-utils'` 오류

- [ ] **Step 3: lib/item-utils.ts 구현**

```typescript
// lib/item-utils.ts
import type { Item, ItemStatus } from './mock-data'

export function filterItems(items: Item[], status: ItemStatus | null): Item[] {
  if (!status) return items
  return items.filter(item => item.status === status)
}

export function searchItems(items: Item[], query: string): Item[] {
  const q = query.trim().toLowerCase()
  if (!q) return items
  return items.filter(item =>
    item.name.toLowerCase().includes(q) ||
    item.brand.toLowerCase().includes(q) ||
    item.uniqueCode.toLowerCase().includes(q) ||
    (item.memo?.toLowerCase().includes(q) ?? false)
  )
}
```

- [ ] **Step 4: 테스트 통과 확인**

```bash
npx vitest run __tests__/item-utils.test.ts --reporter=verbose
```
Expected: 전체 테스트 PASS

- [ ] **Step 5: 커밋**

```bash
git add lib/item-utils.ts __tests__/item-utils.test.ts
git commit -m "feat: add item filter and search utilities with tests"
```

---

## Task 4: 글로벌 모바일 스타일 + 루트 레이아웃

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: globals.css 업데이트** (기존 내용 전체 교체)

```css
/* app/globals.css */
@import "tailwindcss";

@theme inline {
  --color-brand: #16a34a;
  --color-brand-light: #dcfce7;
  --color-brand-border: #bbf7d0;
  --font-sans: var(--font-geist-sans);
}

*, *::before, *::after {
  box-sizing: border-box;
}

html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  background: #f8fafc;
  color: #0f172a;
  font-family: var(--font-geist-sans), system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent;
}

/* 모바일 최대 너비 센터 정렬 */
#app-shell {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100dvh;
  position: relative;
  background: #f8fafc;
}
```

- [ ] **Step 2: app/layout.tsx 업데이트**

```typescript
// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  title: '창고 물품 관리',
  description: '창고 내 물품 현황을 편리하게 파악하세요',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={geist.variable}>
      <body>
        <div id="app-shell">{children}</div>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: 개발 서버 확인**

```bash
npm run dev
```
브라우저에서 `http://localhost:3000` 열어 흰 배경 페이지 확인 (기존 Next.js 기본 페이지)

- [ ] **Step 4: 커밋**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: configure mobile-first global styles and viewport"
```

---

## Task 5: StatusBadge 컴포넌트

**Files:**
- Create: `components/item/StatusBadge.tsx`

- [ ] **Step 1: StatusBadge.tsx 생성**

```typescript
// components/item/StatusBadge.tsx
import type { ItemStatus } from '@/lib/mock-data'

const statusConfig: Record<ItemStatus, { bg: string; text: string; label: string }> = {
  '보관중': { bg: 'bg-green-100', text: 'text-green-700', label: '보관중' },
  '출고예정': { bg: 'bg-amber-100', text: 'text-amber-700', label: '출고예정' },
  '수리중': { bg: 'bg-red-100', text: 'text-red-600', label: '수리중' },
}

export default function StatusBadge({ status }: { status: ItemStatus }) {
  const { bg, text, label } = statusConfig[status]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${bg} ${text}`}>
      {label}
    </span>
  )
}
```

- [ ] **Step 2: 커밋**

```bash
git add components/item/StatusBadge.tsx
git commit -m "feat: add StatusBadge component"
```

---

## Task 6: BottomTabBar + PageHeader 컴포넌트

**Files:**
- Create: `components/layout/BottomTabBar.tsx`
- Create: `components/layout/PageHeader.tsx`

- [ ] **Step 1: BottomTabBar.tsx 생성**

```typescript
// components/layout/BottomTabBar.tsx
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

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-slate-200 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex">
        {tabs.map(({ href, label, Icon }) => {
          const active = pathname === href || (href === '/home' && pathname.startsWith('/company')) || (href === '/home' && pathname.startsWith('/warehouse')) || (href === '/home' && pathname.startsWith('/item'))
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
                active ? 'text-green-600' : 'text-slate-400'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.75} />
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: PageHeader.tsx 생성**

```typescript
// components/layout/PageHeader.tsx
'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'

interface PageHeaderProps {
  title: string
  breadcrumb?: string   // 상위 경로 이름 (예: "삼성전자 물류센터")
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
```

- [ ] **Step 3: 커밋**

```bash
git add components/layout/BottomTabBar.tsx components/layout/PageHeader.tsx
git commit -m "feat: add BottomTabBar and PageHeader layout components"
```

---

## Task 7: 앱 셸 레이아웃 + 루트 리다이렉트

**Files:**
- Create: `app/(app)/layout.tsx`
- Create: `app/(auth)/login/page.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: (app)/layout.tsx 생성**

```typescript
// app/(app)/layout.tsx
import BottomTabBar from '@/components/layout/BottomTabBar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1 pb-[calc(56px+env(safe-area-inset-bottom))]">
        {children}
      </main>
      <BottomTabBar />
    </div>
  )
}
```

- [ ] **Step 2: app/page.tsx를 /login 리다이렉트로 교체**

```typescript
// app/page.tsx
import { redirect } from 'next/navigation'

export default function RootPage() {
  redirect('/login')
}
```

- [ ] **Step 3: 개발 서버에서 / 접근 시 /login 리다이렉트 확인**

```bash
npm run dev
```
브라우저에서 `http://localhost:3000` → `/login` 으로 자동 이동하는지 확인 (404 페이지가 뜨면 정상, login 페이지 아직 없음)

- [ ] **Step 4: 커밋**

```bash
git add app/\(app\)/layout.tsx app/page.tsx
git commit -m "feat: add app shell layout with bottom tab and root redirect"
```

---

## Task 8: 로그인 화면

**Files:**
- Create: `app/(auth)/login/page.tsx`

- [ ] **Step 1: 로그인 페이지 생성**

```typescript
// app/(auth)/login/page.tsx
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
```

- [ ] **Step 2: 로그인 화면 동작 확인**

```bash
npm run dev
```
- `http://localhost:3000/login` 접속
- 이메일 + 비밀번호 입력 후 로그인 버튼 클릭 → `/home` 이동 확인 (404 정상, home 미구현)

- [ ] **Step 3: 커밋**

```bash
git add "app/(auth)/login/page.tsx"
git commit -m "feat: add login screen with mock auth"
```

---

## Task 9: 홈 화면 — 회사 목록

**Files:**
- Create: `app/(app)/home/page.tsx`
- Create: `components/company/CompanyCard.tsx`

- [ ] **Step 1: CompanyCard.tsx 생성**

```typescript
// components/company/CompanyCard.tsx
import Link from 'next/link'
import { Building2, ChevronRight } from 'lucide-react'
import type { Company } from '@/lib/mock-data'

interface CompanyCardProps {
  company: Company
  warehouseCount: number
  itemCount: number
}

export default function CompanyCard({ company, warehouseCount, itemCount }: CompanyCardProps) {
  return (
    <Link href={`/company/${company.id}`}>
      <div className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 active:bg-slate-50 transition">
        <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
          <Building2 size={20} className="text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-900 text-sm truncate">{company.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">창고 {warehouseCount}개 · 물건 {itemCount}개</p>
        </div>
        <ChevronRight size={18} className="text-slate-300 shrink-0" />
      </div>
    </Link>
  )
}
```

- [ ] **Step 2: home/page.tsx 생성**

```typescript
// app/(app)/home/page.tsx
import CompanyCard from '@/components/company/CompanyCard'
import { companies, getWarehousesByCompany, getItemsByWarehouse } from '@/lib/mock-data'

export default function HomePage() {
  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h2 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">내 회사 목록</h2>
        <p className="text-xl font-bold text-slate-900">창고 관리</p>
      </div>
      <div className="flex flex-col gap-3">
        {companies.map(company => {
          const warehouses = getWarehousesByCompany(company.id)
          const itemCount = warehouses.reduce(
            (sum, w) => sum + getItemsByWarehouse(w.id).length,
            0
          )
          return (
            <CompanyCard
              key={company.id}
              company={company}
              warehouseCount={warehouses.length}
              itemCount={itemCount}
            />
          )
        })}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 홈 화면 확인**

```bash
npm run dev
```
- 로그인 후 `/home` 에서 회사 3개 카드 확인
- 바텀 탭 표시 확인
- 카드 클릭 → `/company/c1` (404, warehouse 미구현)

- [ ] **Step 4: 커밋**

```bash
git add "app/(app)/home/page.tsx" components/company/CompanyCard.tsx
git commit -m "feat: add home screen with company list"
```

---

## Task 10: 창고 목록 화면

**Files:**
- Create: `app/(app)/company/[id]/page.tsx`
- Create: `components/warehouse/WarehouseCard.tsx`

- [ ] **Step 1: WarehouseCard.tsx 생성**

```typescript
// components/warehouse/WarehouseCard.tsx
import Link from 'next/link'
import { Warehouse, ChevronRight } from 'lucide-react'
import type { Warehouse as WarehouseType } from '@/lib/mock-data'

interface WarehouseCardProps {
  warehouse: WarehouseType
  counts: { total: number; 보관중: number; 출고예정: number; 수리중: number }
}

export default function WarehouseCard({ warehouse, counts }: WarehouseCardProps) {
  return (
    <Link href={`/warehouse/${warehouse.id}`}>
      <div className="bg-white border border-slate-100 rounded-2xl p-4 active:bg-slate-50 transition">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
              <Warehouse size={18} className="text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">{warehouse.name}</p>
              <p className="text-xs text-slate-400">물건 {counts.total}개</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {counts.보관중 > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">
              보관중 {counts.보관중}
            </span>
          )}
          {counts.출고예정 > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium">
              출고예정 {counts.출고예정}
            </span>
          )}
          {counts.수리중 > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-red-100 text-red-600 font-medium">
              수리중 {counts.수리중}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
```

- [ ] **Step 2: company/[id]/page.tsx 생성**

```typescript
// app/(app)/company/[id]/page.tsx
import { notFound } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import WarehouseCard from '@/components/warehouse/WarehouseCard'
import { getCompanyById, getWarehousesByCompany, getItemCountByStatus } from '@/lib/mock-data'

export default function CompanyPage({ params }: { params: { id: string } }) {
  const company = getCompanyById(params.id)
  if (!company) notFound()

  const warehouses = getWarehousesByCompany(params.id)

  return (
    <div>
      <PageHeader title="창고 목록" breadcrumb={company.name} />
      <div className="px-4 py-4 flex flex-col gap-3">
        {warehouses.map(warehouse => (
          <WarehouseCard
            key={warehouse.id}
            warehouse={warehouse}
            counts={getItemCountByStatus(warehouse.id)}
          />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 창고 목록 확인**

```bash
npm run dev
```
- `/home` → 회사 카드 클릭 → `/company/c1` 창고 목록 확인
- 뒤로가기 버튼 동작 확인
- 상태별 카운트 배지 확인

- [ ] **Step 4: 커밋**

```bash
git add "app/(app)/company/[id]/page.tsx" components/warehouse/WarehouseCard.tsx
git commit -m "feat: add warehouse list screen"
```

---

## Task 11: 물건 목록 화면 (필터 칩 포함)

**Files:**
- Create: `components/item/StatusFilterChips.tsx`
- Create: `components/item/ItemRow.tsx`
- Create: `app/(app)/warehouse/[id]/page.tsx`

- [ ] **Step 1: StatusFilterChips.tsx 생성**

```typescript
// components/item/StatusFilterChips.tsx
'use client'

import type { ItemStatus } from '@/lib/mock-data'

interface StatusFilterChipsProps {
  total: number
  counts: { 출고예정: number; 수리중: number }
  selected: ItemStatus | null
  onChange: (status: ItemStatus | null) => void
}

export default function StatusFilterChips({ total, counts, selected, onChange }: StatusFilterChipsProps) {
  const chips: { label: string; value: ItemStatus | null; count: number }[] = [
    { label: '전체', value: null, count: total },
    { label: '출고예정', value: '출고예정', count: counts.출고예정 },
    { label: '수리중', value: '수리중', count: counts.수리중 },
  ]

  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5">
      {chips.map(chip => {
        const active = selected === chip.value
        return (
          <button
            key={chip.label}
            onClick={() => onChange(chip.value)}
            className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              active
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-slate-500 border-slate-200'
            }`}
          >
            {chip.label}
            <span className={`text-[10px] ${active ? 'text-green-100' : 'text-slate-400'}`}>
              {chip.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
```

- [ ] **Step 2: ItemRow.tsx 생성**

```typescript
// components/item/ItemRow.tsx
import Link from 'next/link'
import StatusBadge from './StatusBadge'
import type { Item } from '@/lib/mock-data'

const rowBg: Record<string, string> = {
  '보관중': 'bg-white border-slate-100',
  '출고예정': 'bg-amber-50 border-amber-200',
  '수리중': 'bg-red-50 border-red-200',
}

export default function ItemRow({ item }: { item: Item }) {
  return (
    <Link href={`/item/${item.id}`}>
      <div className={`flex items-center justify-between px-4 py-3.5 rounded-2xl border ${rowBg[item.status]} active:opacity-70 transition`}>
        <div className="min-w-0 mr-3">
          <p className={`font-semibold text-sm truncate ${item.status !== '보관중' ? 'text-slate-800' : 'text-slate-900'}`}>
            {item.name}
          </p>
          <p className="text-xs text-slate-400 truncate mt-0.5">
            {item.brand} · {item.location} · #{item.uniqueCode}
          </p>
        </div>
        <StatusBadge status={item.status} />
      </div>
    </Link>
  )
}
```

- [ ] **Step 3: warehouse/[id]/page.tsx 생성** (클라이언트 컴포넌트 — 필터 상태 보유)

```typescript
// app/(app)/warehouse/[id]/page.tsx
'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import StatusFilterChips from '@/components/item/StatusFilterChips'
import ItemRow from '@/components/item/ItemRow'
import { getWarehouseById, getCompanyById, getItemsByWarehouse, getItemCountByStatus } from '@/lib/mock-data'
import { filterItems } from '@/lib/item-utils'
import type { ItemStatus } from '@/lib/mock-data'

export default function WarehousePage({ params }: { params: { id: string } }) {
  const warehouse = getWarehouseById(params.id)
  if (!warehouse) notFound()

  const company = getCompanyById(warehouse.companyId)
  const allItems = getItemsByWarehouse(params.id)
  const counts = getItemCountByStatus(params.id)
  const [filter, setFilter] = useState<ItemStatus | null>(null)
  const visibleItems = filterItems(allItems, filter)

  return (
    <div>
      <PageHeader
        title={warehouse.name}
        breadcrumb={company?.name}
      />
      <div className="px-4 py-3">
        <StatusFilterChips
          total={counts.total}
          counts={{ 출고예정: counts.출고예정, 수리중: counts.수리중 }}
          selected={filter}
          onChange={setFilter}
        />
      </div>
      <div className="px-4 flex flex-col gap-2 pb-4">
        {visibleItems.length === 0 ? (
          <p className="text-center text-sm text-slate-400 py-10">해당 상태의 물건이 없습니다</p>
        ) : (
          visibleItems.map(item => <ItemRow key={item.id} item={item} />)
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 4: 물건 목록 화면 확인**

```bash
npm run dev
```
- `/warehouse/w1` 접속
- 물건 목록 표시 확인 (출고예정은 노란 배경, 수리중은 빨간 배경)
- 필터 칩 클릭 시 목록 필터링 확인
- 필터 칩 다시 클릭 시 전체 복귀 확인

- [ ] **Step 5: 커밋**

```bash
git add "app/(app)/warehouse/[id]/page.tsx" components/item/StatusFilterChips.tsx components/item/ItemRow.tsx
git commit -m "feat: add item list screen with status filter chips"
```

---

## Task 12: 물건 상세 화면

**Files:**
- Create: `app/(app)/item/[id]/page.tsx`

- [ ] **Step 1: item/[id]/page.tsx 생성**

```typescript
// app/(app)/item/[id]/page.tsx
import { notFound } from 'next/navigation'
import { Camera } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import StatusBadge from '@/components/item/StatusBadge'
import { getItemById, getWarehouseById, getCompanyById } from '@/lib/mock-data'

const rowBg: Record<string, string> = {
  '보관중': 'border-green-200 bg-green-50',
  '출고예정': 'border-amber-200 bg-amber-50',
  '수리중': 'border-red-200 bg-red-50',
}

const memoColor: Record<string, string> = {
  '보관중': 'border-l-green-400 bg-green-50 text-green-800',
  '출고예정': 'border-l-amber-400 bg-amber-50 text-amber-800',
  '수리중': 'border-l-red-400 bg-red-50 text-red-800',
}

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const item = getItemById(params.id)
  if (!item) notFound()

  const warehouse = getWarehouseById(item.warehouseId)
  const company = getCompanyById(warehouse?.companyId ?? '')

  const infoRows = [
    { label: '고유번호', value: `#${item.uniqueCode}` },
    { label: '브랜드', value: item.brand },
    { label: '위치', value: `${warehouse?.name ?? ''} · ${item.location}` },
    { label: '소속 회사', value: company?.name ?? '-' },
    { label: '입고일', value: item.inboundDate },
  ]

  return (
    <div>
      <PageHeader title="물건 상세" breadcrumb={warehouse?.name} />
      <div className="px-4 py-4 flex flex-col gap-4">
        {/* 사진 영역 */}
        <div className="w-full aspect-video bg-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 border border-slate-200">
          <Camera size={32} className="text-slate-300" />
          <p className="text-xs text-slate-400">사진 없음</p>
        </div>

        {/* 기구명 + 상태 */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900 leading-tight">{item.name}</h2>
          <div className="shrink-0 mt-0.5">
            <StatusBadge status={item.status} />
          </div>
        </div>

        {/* 정보 카드 */}
        <div className={`rounded-2xl border p-4 flex flex-col gap-3 ${rowBg[item.status]}`}>
          {infoRows.map(row => (
            <div key={row.label} className="flex justify-between items-center">
              <span className="text-xs text-slate-500">{row.label}</span>
              <span className="text-sm font-semibold text-slate-900">{row.value}</span>
            </div>
          ))}
        </div>

        {/* 메모 */}
        {item.memo && (
          <div className={`border-l-4 rounded-r-xl px-4 py-3 text-sm ${memoColor[item.status]}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-60">메모</p>
            {item.memo}
          </div>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 물건 상세 확인**

```bash
npm run dev
```
- `/item/i2` 접속 (출고예정 물건)
- 노란색 계열 카드, 메모 표시 확인
- `/item/i3` 접속 (수리중 물건)
- 빨간색 계열 카드 확인

- [ ] **Step 3: 커밋**

```bash
git add "app/(app)/item/[id]/page.tsx"
git commit -m "feat: add item detail screen"
```

---

## Task 13: 검색 화면

**Files:**
- Create: `app/(app)/search/page.tsx`

- [ ] **Step 1: search/page.tsx 생성**

```typescript
// app/(app)/search/page.tsx
'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import ItemRow from '@/components/item/ItemRow'
import { items, getWarehouseById } from '@/lib/mock-data'
import { searchItems } from '@/lib/item-utils'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const results = query.trim() ? searchItems(items, query) : []

  return (
    <div className="flex flex-col min-h-full">
      {/* 검색 헤더 */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-100 px-4 pt-3 pb-3">
        <p className="text-xl font-bold text-slate-900 mb-3">검색</p>
        <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2.5">
          <Search size={16} className="text-slate-400 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="기구명, 브랜드, 고유번호 검색"
            className="flex-1 bg-transparent text-sm outline-none text-slate-900 placeholder:text-slate-400"
            autoFocus
          />
        </div>
      </div>

      {/* 결과 목록 */}
      <div className="px-4 py-3 flex flex-col gap-2">
        {query.trim() === '' && (
          <p className="text-center text-sm text-slate-400 py-16">검색어를 입력하세요</p>
        )}
        {query.trim() !== '' && results.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-16">검색 결과가 없습니다</p>
        )}
        {results.map(item => {
          const warehouse = getWarehouseById(item.warehouseId)
          return (
            <div key={item.id} className="flex flex-col gap-0.5">
              <p className="text-[11px] text-slate-400 px-1">
                {warehouse?.name ?? ''}
              </p>
              <ItemRow item={item} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 검색 동작 확인**

```bash
npm run dev
```
- 바텀 탭 검색 아이콘 클릭 → `/search`
- "레이저" 입력 → 레이저 커터 1개 결과 확인
- "출고" 입력 → 출고예정 메모가 있는 아이템 확인
- 빈 입력 → "검색어를 입력하세요" 메시지 확인

- [ ] **Step 3: 커밋**

```bash
git add "app/(app)/search/page.tsx"
git commit -m "feat: add search screen"
```

---

## Task 14: 내 정보 화면

**Files:**
- Create: `app/(app)/profile/page.tsx`

- [ ] **Step 1: profile/page.tsx 생성**

```typescript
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
```

- [ ] **Step 2: 내 정보 화면 확인**

```bash
npm run dev
```
- 바텀 탭 "내 정보" 클릭 → `/profile`
- 사용자 정보, 권한 안내, 로그아웃 버튼 확인
- 로그아웃 클릭 → `/login` 이동 확인

- [ ] **Step 3: 전체 흐름 E2E 확인**

```
로그인 → 홈(회사목록) → 회사 클릭 → 창고목록 → 창고 클릭 → 물건목록 →
필터칩 클릭 → 물건 클릭 → 물건상세 → 뒤로가기 반복 → 검색탭 → 검색 → 내정보탭
```

모든 화면 이동과 UI가 의도대로 동작하는지 확인.

- [ ] **Step 4: 최종 테스트 실행**

```bash
npx vitest run --reporter=verbose
```
Expected: 전체 테스트 PASS

- [ ] **Step 5: 최종 커밋**

```bash
git add "app/(app)/profile/page.tsx"
git commit -m "feat: add profile screen"

git add -A
git commit -m "chore: complete mobile UI mockup" --allow-empty
```

---

## 자체 검토 (Spec Coverage)

| 스펙 요구사항 | 구현 태스크 |
|---|---|
| 회사 목록 | Task 9 |
| 창고 목록 (상태 카운트) | Task 10 |
| 물건 목록 + 상태 필터 | Task 11 |
| 상태별 행 배경색 | Task 11 (ItemRow) |
| 물건 상세 (사진/위치/브랜드/메모) | Task 12 |
| 검색 기능 | Task 13 |
| 내 정보 (역할 표시) | Task 14 |
| 바텀 탭 네비게이션 | Task 6, 7 |
| 모바일 safe-area | Task 4, 6 |
| 로그인 화면 | Task 8 |
| Mock 데이터 | Task 2 |
| 필터/검색 유틸 테스트 | Task 3 |
