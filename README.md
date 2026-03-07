# 방송국 (Broadcasting Station)

커뮤니티, 라이브 스트리밍, 음악, 갤러리, 쇼핑 등 다양한 기능을 제공하는 방송국 플랫폼입니다.

---

## 목차

1. [프로젝트 소개](#프로젝트-소개)
2. [필수 프로그램 설치법](#필수-프로그램-설치법)
3. [홈페이지 설치법 (프로젝트 설정)](#홈페이지-설치법-프로젝트-설정)
4. [홈페이지 키는법 (실행 방법)](#홈페이지-키는법-실행-방법)
5. [홈페이지 사용법](#홈페이지-사용법)
6. [운영을 위한 프로그램 사용법](#운영을-위한-프로그램-사용법)
7. [배포 방법](#배포-방법)
8. [기술 스택](#기술-스택)
9. [프로젝트 구조](#프로젝트-구조)

---

## 프로젝트 소개

**방송국**은 Next.js 기반의 방송 커뮤니티 플랫폼입니다. 다음과 같은 주요 기능을 제공합니다:

- **라이브 스트리밍** — 실시간 방송 시청
- **커뮤니티** — 게시글 작성, 댓글, 좋아요
- **음악 플레이리스트** — 오프닝, 엔딩, BGM, 인기곡 관리
- **갤러리** — 팬아트, 캡처, 밈, 멤버십 전용 콘텐츠
- **쇼핑** — 의류, 액세서리, 디지털 상품, 한정판
- **멤버십** — BRONZE, SILVER, GOLD, DIAMOND 등급 시스템
- **포인트 시스템** — 활동 보상 및 포인트 샵
- **이벤트** — 추첨, 퀴즈, 기념일 이벤트
- **미니게임** — 출석체크, 룰렛, 퀴즈, 랜덤박스
- **투표** — 설문조사 및 투표
- **스케줄** — 방송 시간표 관리

---

## 필수 프로그램 설치법

홈페이지를 실행하려면 아래 프로그램들이 필요합니다.

### 1. Node.js 설치

Node.js는 JavaScript를 서버에서 실행할 수 있게 해주는 런타임입니다.

1. [Node.js 공식 사이트](https://nodejs.org/ko)에 접속합니다.
2. **LTS (Long Term Support)** 버전을 다운로드합니다 (18.x 이상 권장).
3. 다운로드한 설치 파일을 실행하고 안내에 따라 설치합니다.
4. 설치 확인:

```bash
node --version    # 예: v20.11.0
npm --version     # 예: 10.2.4
```

### 2. Git 설치

Git은 소스 코드를 관리하는 버전 관리 도구입니다.

1. [Git 공식 사이트](https://git-scm.com/downloads)에서 운영체제에 맞는 버전을 다운로드합니다.
2. 설치 파일을 실행하고 기본 옵션으로 설치합니다.
3. 설치 확인:

```bash
git --version     # 예: git version 2.43.0
```

### 3. PostgreSQL 설치

PostgreSQL은 이 프로젝트에서 사용하는 데이터베이스입니다.

1. [PostgreSQL 공식 사이트](https://www.postgresql.org/download/)에서 운영체제에 맞는 버전을 다운로드합니다.
2. 설치 중 비밀번호를 설정합니다. 이 비밀번호를 기억해 주세요.
3. 기본 포트 `5432`를 사용합니다.
4. 설치 확인:

```bash
psql --version    # 예: psql (PostgreSQL) 16.1
```

5. 데이터베이스를 생성합니다:

```bash
# PostgreSQL에 접속
psql -U postgres

# 데이터베이스 생성
CREATE DATABASE broadcasting_station;

# 접속 종료
\q
```

### 4. 코드 에디터 (선택사항)

코드를 편집하려면 에디터가 필요합니다. [Visual Studio Code](https://code.visualstudio.com/)를 추천합니다.

---

## 홈페이지 설치법 (프로젝트 설정)

### 1단계: 소스 코드 다운로드

```bash
git clone https://github.com/junggyeol4444/ho.git
cd ho
```

### 2단계: 패키지 설치

프로젝트에서 사용하는 라이브러리들을 설치합니다.

```bash
npm install
```

### 3단계: 환경 변수 설정

프로젝트 루트 디렉토리에 `.env` 파일을 생성하고 아래 내용을 입력합니다:

```env
# 데이터베이스 연결 주소
# 아래 [비밀번호] 부분을 PostgreSQL 설치 시 설정한 비밀번호로 변경하세요
DATABASE_URL="postgresql://postgres:[비밀번호]@localhost:5432/broadcasting_station"

# NextAuth 설정
NEXTAUTH_SECRET="여기에-임의의-비밀키를-입력하세요"
NEXTAUTH_URL="http://localhost:3000"
```

> **참고:** `NEXTAUTH_SECRET`은 아무 문자열이나 사용 가능합니다. 보안을 위해 긴 랜덤 문자열을 권장합니다.

### 4단계: 데이터베이스 테이블 생성

Prisma를 사용하여 데이터베이스 테이블을 자동으로 생성합니다:

```bash
npx prisma db push
```

### 5단계: (선택사항) Prisma Client 생성

```bash
npx prisma generate
```

---

## 홈페이지 키는법 (실행 방법)

### 개발 모드로 실행

개발 중에는 코드를 수정하면 자동으로 반영됩니다.

```bash
npm run dev
```

실행 후 브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 홈페이지를 볼 수 있습니다.

### 프로덕션 모드로 실행

실제 서비스 배포 시에는 프로덕션 빌드를 합니다:

```bash
# 1. 프로젝트 빌드
npm run build

# 2. 프로덕션 서버 실행
npm start
```

### 데모 계정

테스트용 데모 계정이 준비되어 있습니다:

| 항목 | 값 |
|------|-----|
| 이메일 | `demo@example.com` |
| 비밀번호 | `password` |

---

## 홈페이지 사용법

### 메인 페이지 (`/`)

- **라이브 스트리밍**: 실시간 방송 화면을 볼 수 있습니다.
- **공지사항 미리보기**: 최신 공지사항을 확인할 수 있습니다.
- **인기 게시글**: 커뮤니티의 인기 게시글을 볼 수 있습니다.
- **최신 영상**: 최근 업로드된 영상 목록을 확인할 수 있습니다.
- **사이드바**: 빠른 메뉴 이동이 가능합니다.

### 커뮤니티 (`/community`)

- 카테고리별 게시글 목록을 볼 수 있습니다 (공지, 자유, 팬아트, 리뷰, 밈, 질문, 멤버십).
- 게시글 작성, 댓글 달기, 좋아요 기능을 사용할 수 있습니다.

### 쇼핑 (`/shop`)

- 의류, 액세서리, 디지털 상품, 한정판 상품을 구매할 수 있습니다.
- 장바구니에 상품을 담고 주문할 수 있습니다.

### 음악 (`/music`)

- 오프닝, 엔딩, BGM, 인기곡 카테고리별 플레이리스트를 관리합니다.
- 미니 플레이어로 음악을 재생할 수 있습니다.

### 갤러리 (`/gallery`)

- 팬아트, 캡처, 밈 이미지를 업로드하고 감상할 수 있습니다.
- 멤버십 전용 갤러리도 있습니다.

### 멤버십 (`/membership`)

- BRONZE, SILVER, GOLD, DIAMOND 등급 혜택을 확인할 수 있습니다.
- 멤버십에 가입하여 전용 콘텐츠에 접근할 수 있습니다.

### 기타 페이지

| 페이지 | 경로 | 설명 |
|--------|------|------|
| 공지사항 | `/notice` | 공지사항 목록 및 상세 보기 |
| 스케줄 | `/schedule` | 방송 시간표 확인 |
| 투표 | `/poll` | 투표 및 설문 참여 |
| 이벤트 | `/event` | 추첨, 퀴즈, 기념일 이벤트 참여 |
| 미니게임 | `/minigame` | 출석체크, 룰렛, 퀴즈, 랜덤박스 |
| 소개 | `/about` | 방송국 소개 |
| 명예의 전당 | `/hall-of-fame` | 명예의 전당 |
| 마이페이지 | `/mypage` | 내 정보 관리 |
| 포인트샵 | `/point-shop` | 포인트로 아이템 구매 |
| 고객지원 | `/support` | 문의 및 지원 |

---

## 운영을 위한 프로그램 사용법

### npm — 패키지 관리

npm은 프로젝트에 필요한 라이브러리를 관리합니다.

```bash
# 의존성 설치
npm install

# 새 패키지 추가
npm install 패키지이름

# 개발 전용 패키지 추가
npm install --save-dev 패키지이름

# 패키지 제거
npm uninstall 패키지이름
```

### Next.js — 프레임워크 명령어

```bash
# 개발 서버 실행 (코드 변경 시 자동 반영)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 코드 스타일 검사
npm run lint
```

### Prisma — 데이터베이스 관리

Prisma는 데이터베이스를 쉽게 관리할 수 있는 ORM 도구입니다.

```bash
# 데이터베이스 스키마를 DB에 적용 (개발 중)
npx prisma db push

# 마이그레이션 생성 및 적용 (프로덕션)
npx prisma migrate dev --name 변경사항_설명

# Prisma Client 재생성
npx prisma generate

# 데이터베이스 시각적으로 확인 (Prisma Studio)
npx prisma studio
```

> **Prisma Studio** 실행 시 브라우저에서 [http://localhost:5555](http://localhost:5555)로 접속하면 데이터베이스 내용을 시각적으로 확인하고 편집할 수 있습니다.

### 데이터베이스 스키마 수정

데이터베이스 구조를 변경하려면:

1. `prisma/schema.prisma` 파일을 수정합니다.
2. 변경 사항을 데이터베이스에 적용합니다:

```bash
npx prisma db push
```

### ESLint — 코드 검사

```bash
# 코드 스타일 및 오류 검사
npm run lint
```

---

## 배포 방법

### Vercel을 이용한 배포 (추천)

가장 쉬운 배포 방법은 [Vercel](https://vercel.com)을 이용하는 것입니다:

1. [Vercel](https://vercel.com)에 가입합니다.
2. GitHub 저장소를 연결합니다.
3. 환경 변수 (`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`)를 설정합니다.
4. 자동으로 빌드 및 배포됩니다.

### 자체 서버 배포

```bash
# 1. 소스 코드 다운로드
git clone https://github.com/junggyeol4444/ho.git
cd ho

# 2. 패키지 설치
npm install

# 3. 환경 변수 설정
# .env 파일을 생성하고 위의 환경 변수 설정 섹션 참고

# 4. 데이터베이스 마이그레이션
npx prisma migrate deploy

# 5. 프로덕션 빌드
npm run build

# 6. 서버 실행
npm start
```

---

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16, React 19 |
| 언어 | TypeScript 5 |
| 스타일링 | Tailwind CSS 4 |
| 상태 관리 | Zustand |
| 데이터 페칭 | React Query, Axios |
| 폼 관리 | React Hook Form, Zod |
| 인증 | NextAuth.js v4 |
| 데이터베이스 | PostgreSQL + Prisma ORM |
| 아이콘 | Lucide React, React Icons |

---

## 프로젝트 구조

```
ho/
├── prisma/
│   └── schema.prisma          # 데이터베이스 스키마 정의
├── public/                    # 정적 파일 (이미지, 아이콘 등)
├── src/
│   ├── app/                   # 페이지 및 API 라우트
│   │   ├── api/               # REST API 엔드포인트
│   │   ├── community/         # 커뮤니티 페이지
│   │   ├── shop/              # 쇼핑 페이지
│   │   ├── music/             # 음악 페이지
│   │   ├── gallery/           # 갤러리 페이지
│   │   ├── membership/        # 멤버십 페이지
│   │   └── ...                # 기타 페이지들
│   ├── components/            # React 컴포넌트
│   │   ├── layout/            # 레이아웃 (Header, Footer 등)
│   │   ├── ui/                # 재사용 UI (Button, Card 등)
│   │   ├── common/            # 공통 컴포넌트
│   │   └── ...                # 기능별 컴포넌트
│   ├── lib/                   # 유틸리티 및 설정
│   ├── store/                 # Zustand 상태 관리
│   └── types/                 # TypeScript 타입 정의
├── .env                       # 환경 변수 (직접 생성 필요)
├── package.json               # 프로젝트 설정 및 의존성
└── tsconfig.json              # TypeScript 설정
```
