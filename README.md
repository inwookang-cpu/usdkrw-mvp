# 달러원.co.kr MVP

> 진짜 환율은 따로 있습니다 - 시장 기준에 가까운 달러-원 환율

StableFX 서비스로 연결되는 환율 정보 랜딩 페이지

---

## 🚀 빠른 시작

### 1. 설치

```bash
# pnpm 사용 (권장)
pnpm install

# 또는 npm
npm install
```

### 2. 환경변수 설정

```bash
cp .env.example .env
```

`.env` 파일을 열어 StableFX URL을 설정하세요:

```env
NEXT_PUBLIC_STABLEFX_URL=https://stablefx.example.com
```

### 3. 개발 서버 실행

```bash
# pnpm
pnpm dev

# 또는 npm
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

---

## 📦 빌드 및 프로덕션

### 로컬 빌드 및 실행

```bash
# 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start
```

### 타입 체크

```bash
pnpm type-check
```

---

## 🌐 AWS 배포 옵션

### Option A: 정적 사이트 (S3 + CloudFront)

**주의**: 이 옵션은 API Routes를 사용할 수 없습니다. 클라이언트에서 외부 API를 직접 호출해야 합니다.

1. `next.config.js` 수정:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
}

module.exports = nextConfig
```

2. 빌드:

```bash
pnpm build
```

3. S3 버킷 생성 및 정적 호스팅 설정

4. `out/` 디렉토리를 S3에 업로드

5. CloudFront 배포 생성 (선택 사항, CDN 및 HTTPS)

**장점**: 저렴한 비용, 빠른 속도
**단점**: API Routes 불가, 서버 사이드 기능 제한

---

### Option B: Next.js SSR (AWS Amplify 또는 Serverless)

#### B-1. AWS Amplify (권장 - 가장 쉬움)

1. AWS Amplify 콘솔에서 앱 생성

2. GitHub 리포지토리 연결

3. 빌드 설정:
   - Build command: `pnpm build` (또는 `npm run build`)
   - Output directory: `.next`

4. 환경변수 설정:
   - `NEXT_PUBLIC_STABLEFX_URL`

5. 배포 (자동)

**장점**: 완전 관리형, CI/CD 자동화, SSR/API Routes 지원
**단점**: 비용이 Option A보다 높음

#### B-2. Serverless (Lambda + API Gateway)

Serverless Framework 또는 AWS CDK 사용:

```bash
# serverless-next.js 플러그인 사용
npx serverless
```

또는 수동으로:
1. Lambda 함수 생성
2. API Gateway 설정
3. CloudFront 배포 연결

**장점**: 유연한 설정, 세밀한 제어
**단점**: 초기 설정 복잡도 높음

---

## 📁 프로젝트 구조

```
usdkrw-mvp/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── usdkrw/
│   │   │       └── route.ts        # USD/KRW API (mock)
│   │   ├── globals.css
│   │   ├── layout.tsx              # Root Layout + SEO
│   │   └── page.tsx                # 메인 페이지
│   └── components/
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── ExchangeRateCard.tsx    # 실시간 환율 카드
│       ├── Section2.tsx
│       ├── Section3.tsx
│       ├── Section4.tsx
│       ├── Section5.tsx
│       ├── Section6.tsx
│       ├── CTAButton.tsx
│       └── Footer.tsx
├── public/                         # 정적 파일 (이미지 등)
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🔧 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS
- **Runtime**: Node.js 18+
- **Package Manager**: pnpm (또는 npm)

---

## 🎨 디자인 원칙

- **미니멀**: 과한 그래픽 없이 깔끔하게
- **신뢰감**: 금융 서비스답게 전문성 유지
- **접근성**: WCAG 2.1 AA 준수
- **반응형**: 모바일-퍼스트 디자인
- **톤**: 전문적이되 쉽게 읽히는 카피

---

## 📊 API 엔드포인트

### GET `/api/usdkrw`

실시간 USD/KRW 환율 정보 (현재 Mock 데이터)

**Response**:
```json
{
  "rate": 1337.12,
  "change": 5.34,
  "changePct": 0.40,
  "timestampKST": "2025-12-28T18:30:00.000Z",
  "source": "Demo Feed"
}
```

**캐싱**: 30초 (s-maxage=30)

**향후 개선**: 외부 FX API 연동 (환경변수로 API 키 관리)

---

## 🔄 향후 개선 사항

1. **실제 환율 API 연동**
   - 외부 FX 데이터 소스 (예: Alpha Vantage, Fixer.io)
   - 환경변수로 API 키 관리
   - 에러 핸들링 및 fallback

2. **환율 히스토리 차트**
   - 일별/주별/월별 환율 추이
   - Chart.js 또는 Recharts 사용

3. **환율 알림 기능**
   - 목표 환율 설정
   - 이메일/푸시 알림

4. **다국어 지원**
   - next-intl 또는 next-i18next
   - 영어, 일본어 추가

5. **분석 추가**
   - Google Analytics 4
   - Mixpanel 또는 Amplitude

---

## 📝 라이선스

Private - All Rights Reserved

---

## 👨‍💻 개발자

StableFX Team

문의: contact@stablefx.example.com
