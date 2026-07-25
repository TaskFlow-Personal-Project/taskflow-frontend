# TaskFlow Frontend

TaskFlow는 워크스페이스, 프로젝트, 태스크, 댓글, 파일, 알림, 사용자 정보를 관리할 수 있는 협업형 업무 관리 서비스입니다.

이 저장소는 TaskFlow의 프론트엔드 애플리케이션입니다.  
React, TypeScript, Vite, Tailwind CSS 기반으로 구현했으며, Spring Boot 백엔드 API와 연동됩니다.

TaskFlow Frontend는 단순 화면 구현이 아니라 백엔드에서 제공하는 인증, 워크스페이스, 프로젝트, 태스크, 댓글, 파일, 알림, 사용자 관리 API를 실제 서비스 흐름에 맞게 연결하는 것을 목표로 구현했습니다. 사용자는 로그인 후 워크스페이스를 생성하고, 해당 워크스페이스 안에서 프로젝트와 태스크를 관리할 수 있습니다. 또한 태스크별 댓글과 첨부 파일을 관리할 수 있으며, 태스크 배정 및 댓글 작성으로 발생한 알림을 확인하고 알림에서 바로 태스크 상세 화면으로 이동할 수 있습니다.

---

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| Language | TypeScript |
| Framework | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| HTTP Client | Axios |
| State Management | Zustand |
| Package Manager | npm |

---

## 주요 기능

### 인증

- 회원가입
- 로그인
- Access Token 기반 인증
- 로그인 상태 유지
- 로그아웃
- 보호 라우트 처리
- 인증이 필요한 API 요청 시 Authorization Header 자동 추가

### Workspace

- 워크스페이스 생성
- 워크스페이스 목록 조회
- 워크스페이스 수정
- 워크스페이스 삭제
- 워크스페이스 멤버 조회
- 워크스페이스 기준 프로젝트 화면 이동

### Project

- 프로젝트 생성
- 프로젝트 목록 조회
- 프로젝트 수정
- 프로젝트 상태 변경
- 프로젝트 삭제
- 프로젝트 기준 태스크 화면 이동
- 프로젝트 상태값 한글 표시

### Task

- 태스크 생성
- 태스크 목록 조회
- 상태별 필터링
- 담당자별 필터링
- 키워드 검색
- 페이지네이션
- 태스크 상세 조회
- 태스크 수정
- 태스크 상태 변경
- 태스크 삭제
- 태스크 상태값 한글 표시
- 마감일 포맷 통일

### Comment

- 댓글 목록 조회
- 댓글 작성
- 댓글 수정
- 댓글 삭제
- 태스크 기준 댓글 화면 이동

### File

- 태스크 파일 목록 조회
- 단일 파일 업로드
- 다중 파일 업로드
- 파일 다운로드
- 파일 크기 표시
- 파일 업로드일 포맷 표시

### Notification

- 알림 목록 조회
- 읽지 않은 알림 개수 표시
- 알림 읽음 처리
- 알림에서 태스크 상세 화면 이동
- 알림 타입 한글 표시
- 내부 구현 중심의 ID 노출 최소화

### My Page

- 내 정보 조회
- 이름/이메일 수정
- 비밀번호 변경
- 이메일 변경 후 재로그인 유도
- 비밀번호 변경 후 재로그인 유도
- 사용자 권한 한글 표시

---

## 프로젝트 구조

~~~text
src
├── api
│   └── axiosInstance.ts
├── components
│   └── layout
│       ├── AppHeader.tsx
│       └── PageLayout.tsx
├── features
│   ├── auth
│   │   ├── authApi.ts
│   │   └── authTypes.ts
│   ├── comment
│   │   ├── commentApi.ts
│   │   └── commentTypes.ts
│   ├── notification
│   │   ├── notificationApi.ts
│   │   └── notificationTypes.ts
│   ├── project
│   │   ├── projectApi.ts
│   │   └── projectTypes.ts
│   ├── task
│   │   ├── taskApi.ts
│   │   └── taskTypes.ts
│   ├── taskFile
│   │   ├── taskFileApi.ts
│   │   └── taskFileTypes.ts
│   ├── user
│   │   ├── userApi.ts
│   │   └── userTypes.ts
│   └── workspace
│       ├── workspaceApi.ts
│       ├── workspaceMemberApi.ts
│       ├── workspaceMemberTypes.ts
│       └── workspaceTypes.ts
├── pages
│   ├── CommentPage.tsx
│   ├── DashboardPage.tsx
│   ├── LoginPage.tsx
│   ├── MyPage.tsx
│   ├── NotificationPage.tsx
│   ├── ProjectPage.tsx
│   ├── SignupPage.tsx
│   ├── TaskDetailPage.tsx
│   ├── TaskPage.tsx
│   └── WorkspacePage.tsx
├── routes
│   └── AppRouter.tsx
├── stores
│   └── authStore.ts
├── types
│   └── api.ts
├── utils
│   ├── dateFormat.ts
│   └── labelFormat.ts
├── App.tsx
├── index.css
└── main.tsx
~~~

`api` 폴더는 Axios 인스턴스와 공통 요청 설정을 담당합니다.  
`features` 폴더는 도메인별 API 함수와 타입을 분리하여 관리합니다. 인증, 워크스페이스, 프로젝트, 태스크, 댓글, 파일, 알림, 사용자 기능이 각각 독립적인 feature 단위로 구성되어 있습니다.  
`pages` 폴더는 실제 라우팅되는 화면 컴포넌트를 관리합니다.  
`routes` 폴더는 전체 라우팅 구조와 보호 라우트를 담당합니다.  
`stores` 폴더는 Zustand를 활용한 인증 상태 관리를 담당합니다.  
`types` 폴더는 백엔드 공통 응답 타입을 관리합니다.  
`utils` 폴더는 날짜 포맷, enum 라벨 변환처럼 여러 화면에서 공통으로 사용하는 유틸 함수를 관리합니다.

---

## 실행 방법

### 패키지 설치

~~~bash
npm install
~~~

### 환경변수 설정

프로젝트 루트에 `.env` 파일을 생성합니다.

~~~properties
VITE_API_BASE_URL=http://localhost:8080
~~~

프론트엔드는 해당 환경변수를 기준으로 백엔드 API 서버에 요청을 보냅니다.  
백엔드가 기본 포트인 `8080`에서 실행 중이라면 위 설정을 그대로 사용하면 됩니다.

### 개발 서버 실행

~~~bash
npm run dev
~~~

기본 실행 주소는 다음과 같습니다.

~~~text
http://localhost:5173
~~~

만약 `5173` 포트가 이미 사용 중이면 Vite가 `5174` 같은 다른 포트로 실행될 수 있습니다.  
이 경우 백엔드 CORS 설정에 따라 요청이 막힐 수 있으므로, 기존 Vite 프로세스를 종료한 뒤 다시 실행하는 것을 권장합니다.

### 빌드

~~~bash
npm run build
~~~

빌드가 성공하면 TypeScript 타입 검사와 Vite 빌드 검증이 완료된 것입니다.

---

## 백엔드 실행 조건

TaskFlow Frontend는 Spring Boot 백엔드 API와 연동되는 구조이므로 백엔드 서버가 먼저 실행되어 있어야 합니다.

백엔드 기본 주소는 다음과 같습니다.

~~~text
http://localhost:8080
~~~

백엔드가 Docker Compose로 실행 중인 경우 다음 명령어로 컨테이너 상태를 확인할 수 있습니다.

~~~bash
docker ps
~~~

백엔드 로그는 다음 명령어로 확인할 수 있습니다.

~~~bash
docker logs -f taskflow-backend
~~~

프론트엔드에서 요청하는 API 주소는 `.env`의 `VITE_API_BASE_URL` 값을 기준으로 생성됩니다.

---

## 라우팅 구조

| 경로 | 화면 | 설명 |
| --- | --- | --- |
| `/login` | 로그인 | 사용자 로그인 화면 |
| `/signup` | 회원가입 | 사용자 회원가입 화면 |
| `/dashboard` | 대시보드 | 주요 기능 진입 화면 |
| `/workspaces` | 워크스페이스 목록 | 워크스페이스 조회, 생성, 수정, 삭제 |
| `/workspaces/:workspaceId/projects` | 프로젝트 목록 | 특정 워크스페이스의 프로젝트 관리 |
| `/workspaces/:workspaceId/projects/:projectId/tasks` | 태스크 목록 | 특정 프로젝트의 태스크 관리 |
| `/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/detail` | 태스크 상세 | 태스크 상세 조회, 수정, 삭제, 파일 관리 |
| `/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments` | 댓글 | 특정 태스크의 댓글 관리 |
| `/notifications` | 알림 | 알림 조회, 읽음 처리, 태스크 상세 이동 |
| `/my-page` | 마이페이지 | 내 정보 조회, 개인정보 수정, 비밀번호 변경 |

인증이 필요한 화면은 `ProtectedRoute`를 통해 보호됩니다.  
로그인하지 않은 사용자가 보호된 경로에 접근하면 로그인 화면으로 이동합니다.

---

## API 연동 요약

| 도메인 | Method | URL | 설명 |
| --- | --- | --- | --- |
| Auth | POST | `/api/auth/signup` | 회원가입 |
| Auth | POST | `/api/auth/login` | 로그인 |
| Auth | POST | `/api/auth/reissue` | 토큰 재발급 |
| Auth | POST | `/api/auth/logout` | 로그아웃 |
| User | GET | `/api/users/me` | 내 정보 조회 |
| User | PATCH | `/api/users/me` | 내 정보 수정 |
| User | PATCH | `/api/users/me/password` | 비밀번호 변경 |
| Workspace | GET | `/api/workspaces` | 워크스페이스 목록 조회 |
| Workspace | POST | `/api/workspaces` | 워크스페이스 생성 |
| Workspace | PATCH | `/api/workspaces/:workspaceId` | 워크스페이스 수정 |
| Workspace | DELETE | `/api/workspaces/:workspaceId` | 워크스페이스 삭제 |
| Workspace | GET | `/api/workspaces/:workspaceId/members` | 워크스페이스 멤버 조회 |
| Project | GET | `/api/workspaces/:workspaceId/projects` | 프로젝트 목록 조회 |
| Project | POST | `/api/workspaces/:workspaceId/projects` | 프로젝트 생성 |
| Project | PATCH | `/api/workspaces/:workspaceId/projects/:projectId` | 프로젝트 수정 |
| Project | PATCH | `/api/workspaces/:workspaceId/projects/:projectId/status` | 프로젝트 상태 변경 |
| Project | DELETE | `/api/workspaces/:workspaceId/projects/:projectId` | 프로젝트 삭제 |
| Task | GET | `/api/workspaces/:workspaceId/projects/:projectId/tasks` | 태스크 목록 조회 |
| Task | POST | `/api/workspaces/:workspaceId/projects/:projectId/tasks` | 태스크 생성 |
| Task | GET | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId` | 태스크 상세 조회 |
| Task | PATCH | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId` | 태스크 수정 |
| Task | PATCH | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/status` | 태스크 상태 변경 |
| Task | DELETE | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId` | 태스크 삭제 |
| Comment | GET | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments` | 댓글 목록 조회 |
| Comment | POST | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments` | 댓글 작성 |
| Comment | PATCH | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments/:commentId` | 댓글 수정 |
| Comment | DELETE | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments/:commentId` | 댓글 삭제 |
| File | GET | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/files` | 파일 목록 조회 |
| File | POST | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/files` | 단일 파일 업로드 |
| File | POST | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/files/multiple` | 다중 파일 업로드 |
| File | GET | `/api/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/files/:fileId/download` | 파일 다운로드 |
| Notification | GET | `/api/notifications` | 알림 목록 조회 |
| Notification | PATCH | `/api/notifications/:notificationId/read` | 알림 읽음 처리 |

---

## 화면별 흐름

사용자는 회원가입 또는 로그인 후 대시보드로 이동합니다.  
대시보드에서는 워크스페이스, 알림, 마이페이지로 이동할 수 있습니다.

워크스페이스 화면에서는 워크스페이스를 생성하고 목록을 확인할 수 있습니다.  
각 워크스페이스에서는 프로젝트 목록 화면으로 이동할 수 있으며, 프로젝트 화면에서는 프로젝트 생성, 수정, 삭제, 상태 변경을 수행할 수 있습니다.

프로젝트 화면에서 태스크 보기 버튼을 클릭하면 해당 프로젝트의 태스크 목록으로 이동합니다.  
태스크 목록 화면에서는 태스크 생성, 상태 필터링, 담당자 필터링, 키워드 검색, 페이지네이션을 사용할 수 있습니다.  
각 태스크는 상세 화면 또는 댓글 화면으로 이동할 수 있습니다.

태스크 상세 화면에서는 태스크의 제목, 설명, 상태, 마감일, 생성자, 담당자 정보를 확인할 수 있습니다.  
또한 태스크 수정, 태스크 삭제, 파일 업로드, 파일 다운로드 기능을 사용할 수 있습니다.

댓글 화면에서는 특정 태스크에 대한 댓글을 작성, 수정, 삭제할 수 있습니다.  
댓글 작성 또는 태스크 배정으로 생성된 알림은 알림 화면에서 확인할 수 있습니다.

알림 화면에서는 전체 알림과 읽지 않은 알림 개수를 확인할 수 있습니다.  
알림을 읽음 처리할 수 있으며, 태스크와 연결된 알림은 태스크 상세 화면으로 바로 이동할 수 있습니다.

마이페이지에서는 로그인한 사용자의 이름, 이메일, 권한 정보를 확인할 수 있습니다.  
이름과 이메일을 수정할 수 있으며, 이메일 변경 시 기존 로그인 정보와 달라지므로 재로그인을 유도합니다.  
비밀번호 변경 시에도 보안상 토큰을 삭제하고 다시 로그인하도록 처리합니다.

---

## 화면 표시 정책

TaskFlow Frontend는 백엔드 enum 값을 그대로 노출하지 않고 사용자 친화적인 한글 문구로 변환하여 표시합니다.

| 원본 값 | 표시 문구 |
| --- | --- |
| `TODO` | 할 일 |
| `IN_PROGRESS` | 진행 중 |
| `DONE` | 완료 |
| `ACTIVE` | 진행 중 |
| `ARCHIVED` | 보관됨 |
| `TASK_ASSIGNED` | 태스크 배정 |
| `TASK_COMMENTED` | 댓글 알림 |
| `USER` | 일반 사용자 |
| `ADMIN` | 관리자 |

날짜는 공통 유틸을 통해 한국어 형식으로 표시합니다.  
마감일처럼 날짜만 필요한 값은 `formatDate`를 사용하고, 알림 생성일이나 파일 업로드일처럼 시간까지 필요한 값은 `formatDateTime`을 사용합니다.

화면에는 불필요한 내부 구현 ID 노출을 최소화합니다.  
다만 태스크, 알림, 회원 번호처럼 사용자가 확인할 필요가 있는 값은 한글 문구와 함께 표시합니다.

---

## 인증 처리

로그인 성공 시 Access Token과 Refresh Token은 `localStorage`에 저장됩니다.

~~~text
accessToken
refreshToken
~~~

보호된 API 요청에는 Axios Interceptor를 통해 다음 헤더가 자동으로 포함됩니다.

~~~http
Authorization: Bearer {accessToken}
~~~

로그인, 회원가입, 토큰 재발급 요청에는 기존 Access Token이 불필요하므로 Authorization Header를 붙이지 않도록 처리했습니다.

로그아웃 시 저장된 토큰은 제거되고 로그인 화면으로 이동합니다.  
이메일 변경 또는 비밀번호 변경 성공 시에도 보안상 토큰을 제거하고 다시 로그인하도록 처리합니다.

---

## 상태 관리

인증 상태는 Zustand 기반의 `authStore`에서 관리합니다.

`authStore`는 다음 값을 관리합니다.

- accessToken
- refreshToken
- setTokens
- clearTokens

Access Token과 Refresh Token은 새로고침 후에도 유지될 수 있도록 `localStorage`와 함께 관리합니다.

---

## 공통 응답 타입

백엔드 API 응답은 공통 응답 형식을 사용합니다.

~~~ts
export interface ApiResponse<T> {
  code: string;
  message: string;
  data: T;
}
~~~

페이지네이션 응답은 다음 타입을 사용합니다.

~~~ts
export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}
~~~

프론트엔드는 해당 공통 타입을 기준으로 API 응답을 처리합니다.

---

## 빌드 확인

~~~bash
npm run build
~~~

빌드가 성공하면 TypeScript 타입 검사와 Vite 빌드가 정상적으로 완료된 것입니다.

---

## 관련 저장소

- Backend Repository: TaskFlow Backend
- Frontend Repository: TaskFlow Frontend