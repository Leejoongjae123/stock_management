# 창고 물품 관리 앱 — 프론트엔드 목업 설계

**Date:** 2026-04-28  
**Scope:** 모바일 앱 UI 목업 (실데이터 없음, 개념 검증용)  
**Status:** Approved

---

## 1. 프로젝트 개요

창고 내 물품 현황을 모바일에서 실시간으로 파악하는 앱. 회사 > 창고 > 물건의 계층적 폴더 구조로 물품을 분류하고, 각 물건의 상태(보관중 / 출고예정 / 수리중)를 시각적으로 표시한다.

### 확정 사항

| 항목 | 결정 |
|------|------|
| 플랫폼 | Next.js 모바일 퍼스트 웹 → 추후 React Native WebView 래핑 |
| 이번 범위 | 모바일 앱 UI 목업 (관리자 페이지 제외) |
| 네비게이션 | 바텀 탭(홈 / 검색 / 내 정보) + 드릴다운 |
| 비주얼 | 라이트 모드 + 그린 액센트 (`#16a34a`) |
| 기술 스택 | Next.js 16.2.4, React 19, TypeScript, Tailwind v4, lucide-react |
| 데이터 | Mock 데이터 (`.ts` 파일로 정의, API 없음) |

---

## 2. 화면 구조 및 라우팅

```
app/
├── (auth)/
│   └── login/page.tsx          # 로그인 화면
└── (app)/
    ├── layout.tsx               # 바텀 탭 레이아웃
    ├── home/page.tsx            # 회사 목록
    ├── company/[id]/page.tsx    # 창고 목록
    ├── warehouse/[id]/page.tsx  # 물건 목록 + 상태 필터
    ├── item/[id]/page.tsx       # 물건 상세
    ├── search/page.tsx          # 전체 검색
    └── profile/page.tsx         # 내 정보
```

### 화면 흐름

```
로그인 → 홈(회사 목록) → 창고 목록 → 물건 목록 → 물건 상세
                ↕                              ↕
             검색 탭                      내 정보 탭
```

---

## 3. 화면별 설계

### 3-1. 로그인 (`/login`)
- 로고 + 이메일/비밀번호 입력 + 로그인 버튼
- Mock: 어떤 값이든 입력 시 `/home` 으로 이동

### 3-2. 홈 — 회사 목록 (`/home`)
- 헤더: "내 회사 목록"
- 각 회사 카드: 회사명, 창고 수, 물건 수
- 카드 탭 → `/company/[id]` 드릴다운

### 3-3. 창고 목록 (`/company/[id]`)
- 상단 브레드크럼: `회사명`
- 각 창고 카드: 창고명, 물건 수, 상태별 카운트 배지(보관중 · 출고예정 · 수리중)
- 카드 탭 → `/warehouse/[id]`

### 3-4. 물건 목록 (`/warehouse/[id]`)
- 상단 브레드크럼: `회사명 › 창고명`
- 상태 필터 칩: `전체 N` / `출고예정 N` / `수리중 N`
- 물건 행: 기구명, 브랜드 · 위치 · 고유번호, 상태 배지
- **상태별 행 배경색 구분**:
  - 보관중: 흰색 (기본)
  - 출고예정: 노란색 계열 (`#fffbeb`, 보더 `#fde68a`)
  - 수리중: 빨간색 계열 (`#fff1f2`, 보더 `#fecdd3`)
- 행 탭 → `/item/[id]`

### 3-5. 물건 상세 (`/item/[id]`)
- 사진 영역 (placeholder 이미지)
- 기구명 + 상태 배지
- 정보 그리드: 고유번호, 브랜드, 위치(창고명·구역), 입고일
- 메모 박스 (상태 컬러 테마 적용)

### 3-6. 검색 (`/search`)
- 검색 입력창
- 결과: 기구명, 브랜드명, 고유번호, 메모 키워드 매칭
- 결과 행: 물건 행과 동일한 포맷 + 소속 창고 표시

### 3-7. 내 정보 (`/profile`)
- 사용자명, 역할(관리자 / 초대된 사용자 / 영업사원)
- 로그아웃 버튼

---

## 4. Mock 데이터 구조

```typescript
// lib/mock-data.ts

type ItemStatus = '보관중' | '출고예정' | '수리중'

interface Item {
  id: string
  name: string          // 기구명
  brand: string         // 브랜드명
  location: string      // 구역 (예: A-1)
  status: ItemStatus
  uniqueCode: string    // 고유번호
  memo?: string
  photoUrl?: string
  inboundDate: string   // YYYY-MM-DD
  warehouseId: string
}

interface Warehouse {
  id: string
  name: string
  companyId: string
}

interface Company {
  id: string
  name: string
}
```

---

## 5. 컴포넌트 구조

```
components/
├── layout/
│   ├── BottomTabBar.tsx         # 바텀 탭
│   └── PageHeader.tsx           # 뒤로가기 + 브레드크럼
├── company/
│   └── CompanyCard.tsx
├── warehouse/
│   └── WarehouseCard.tsx
├── item/
│   ├── ItemRow.tsx              # 목록 행 (상태별 배경색)
│   ├── StatusBadge.tsx          # 상태 배지
│   ├── StatusFilterChips.tsx    # 필터 칩 그룹
│   └── ItemDetail.tsx           # 상세 화면 내용
└── search/
    └── SearchBar.tsx
```

---

## 6. 상태 컬러 시스템

| 상태 | 배지 배경 | 배지 텍스트 | 행 배경 | 행 보더 |
|------|-----------|-------------|---------|---------|
| 보관중 | `#dcfce7` | `#16a34a` | `#ffffff` | `#e2e8f0` |
| 출고예정 | `#fef3c7` | `#d97706` | `#fffbeb` | `#fde68a` |
| 수리중 | `#fee2e2` | `#dc2626` | `#fff1f2` | `#fecdd3` |

---

## 7. 반응형 / 모바일 최적화

- 기준 너비: 390px (iPhone 14 기준), max-width: 480px 센터 정렬
- 터치 타겟: 최소 44px
- Safe area: `env(safe-area-inset-bottom)` 바텀 탭에 적용
- `viewport` meta: `width=device-width, initial-scale=1, maximum-scale=1`

---

## 8. 향후 확장 (이번 목업 범위 외)

- 백엔드 API 연결 (Supabase 또는 NestJS)
- 사진 업로드 (S3)
- 권한 분리 (관리자 vs 영업사원 — 상태 변경 버튼 노출 제어)
- 관리자 웹 페이지
- React Native WebView 래핑 (iOS/Android 스토어 배포)
- Push 알림 (출고예정 물건 알림)
