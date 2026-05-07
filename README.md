# 이차방정식과 인수분해 학습 웹앱

React, Vite, Tailwind CSS로 만든 중학생 대상 학습 웹앱입니다.

## 프로젝트 폴더 구조

```text
New project/
├─ index.html                  # React 앱이 붙는 HTML 진입점
├─ package.json                # 실행, 빌드, 배포에 필요한 npm 설정
├─ vercel.json                 # Vercel 배포용 명시 설정
├─ vite.config.js              # Vite + React 빌드 설정
├─ tailwind.config.js          # Tailwind CSS 설정
├─ postcss.config.js           # Tailwind/PostCSS 연결 설정
├─ README.md                   # 실행 및 배포 안내
└─ src/
   ├─ main.jsx                 # React 렌더링 시작점
   ├─ App.jsx                  # 전체 페이지 레이아웃
   ├─ index.css                # Tailwind 지시문과 공통 스타일
   ├─ components/              # 화면 구성 컴포넌트
   └─ utils/
      └─ quadratic.js          # 이차식 분석, 인수분해, 해 계산 로직
```

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 표시되는 로컬 주소로 접속하면 됩니다.

## 주요 기능

- 이차식 입력 후 단계별 인수분해 과정 표시
- 잘못된 입력에 대한 오류 위치와 사고 유도 힌트 제공
- 부호 오류를 줄이기 위한 `+`, `-` 시각 강조
- 공통인수 확인 → 곱이 되는 두 수 찾기 → 인수분해 → 해 구하기 순서의 풀이
- 해와 그래프의 x절편 연결
- 모바일과 PC에 대응하는 Tailwind 반응형 UI
- 컴포넌트와 수학 로직 분리

## Vercel 배포 설정

이 프로젝트는 Vercel에서 바로 빌드되도록 설정되어 있습니다.

- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Framework Preset: `Vite`
- 환경 변수: 현재 필요 없음

## GitHub에 업로드하기

1. [GitHub](https://github.com)에 로그인합니다.
2. 오른쪽 위 `+` 버튼을 누릅니다.
3. `New repository`를 누릅니다.
4. `Repository name`에 예를 들어 `quadratic-learning-app`을 입력합니다.
5. `Public` 또는 `Private` 중 원하는 공개 범위를 선택합니다.
6. `Add a README file`은 체크하지 않습니다. 이미 프로젝트에 README가 있습니다.
7. `Create repository` 버튼을 누릅니다.
8. 화면에 보이는 `HTTPS` 주소를 복사합니다.
9. 프로젝트 폴더에서 아래 명령을 실행합니다.

```bash
git init
git add .
git commit -m "Initial deploy-ready React math learning app"
git branch -M main
git remote add origin https://github.com/사용자이름/quadratic-learning-app.git
git push -u origin main
```

## Vercel에 연결해서 배포하기

1. [Vercel](https://vercel.com)에 접속합니다.
2. `Continue with GitHub` 버튼을 눌러 GitHub 계정으로 로그인합니다.
3. Vercel 대시보드에서 `Add New...` 버튼을 누릅니다.
4. `Project`를 선택합니다.
5. `Import Git Repository` 목록에서 방금 만든 저장소를 찾습니다.
6. 저장소 오른쪽의 `Import` 버튼을 누릅니다.
7. 설정 화면에서 다음 값을 확인합니다.
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
8. `Environment Variables`는 비워 둡니다.
9. `Deploy` 버튼을 누릅니다.
10. 빌드가 끝나면 `Congratulations!` 화면과 함께 배포 URL이 생성됩니다.

생성되는 주소는 보통 아래와 비슷합니다.

```text
https://quadratic-learning-app.vercel.app
```

## 배포 후 수정사항 반영하기

1. 코드를 수정합니다.
2. 로컬에서 가능하면 `npm run build`로 빌드 오류가 없는지 확인합니다.
3. 아래 명령을 실행합니다.

```bash
git add .
git commit -m "Update learning app"
git push
```

4. GitHub에 새 커밋이 올라가면 Vercel이 자동으로 다시 배포합니다.
5. Vercel 대시보드의 해당 프로젝트에서 `Deployments` 탭을 누르면 진행 상태를 볼 수 있습니다.
6. 배포가 끝나면 같은 Production URL에 수정사항이 반영됩니다.
