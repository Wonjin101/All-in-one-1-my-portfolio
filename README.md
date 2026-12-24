# 🧡 반응형 포트폴리오 웹사이트 (순수 HTML · CSS · JavaScript)

본 프로젝트는 React, jQuery, Bootstrap 등 외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다. 시맨틱 마크업과 CSS 변수 기반의 다크 모드, Flexbox와 Grid를 이용한 모바일 퍼스트 반응형 레이아웃을 구현했으며, **GitHub API** 연동을 통해 로딩/성공/에러/빈 상태를 직접 처리하고 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 결과물로 확인하는 것을 목표로 했습니다.

* **배포 URL:** https://wonjin101.github.io/All-in-one-1-my-portfolio/
* **저장소 URL:** https://github.com/Wonjin101/All-in-one-1-my-portfolio

## 🔍 검증 방법 및 결과 위치 요약

| 검증 항목 | 수행 및 검증 핵심 코드 / 명령어 | 결과 위치 및 증거 링크 |
| :--- | :--- | :--- |
| **실행 및 배포** | VS Code `Open with Live Server`, GitHub Pages(`main` 브랜치 `/ (root)`), `<script src="js/main.js" defer>` | [1. 실행 방법 및 배포](#1-실행-방법-및-배포) / [index.html (L7-L8)](./index.html#L7-L8) |
| **시맨틱 마크업** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<label for="name">` ↔ `<input id="name">` | [2. 시맨틱 마크업 구조](#2-시맨틱-마크업-구조) / [index.html (L13-L27)](./index.html#L13-L27), [L76-L97](./index.html#L76-L97) |
| **CSS 변수 및 테마** | `:root { --color-bg; --font-main; --space-md }`, `[data-theme="dark"] { ... }` | [3. CSS 변수와 다크 모드 테마](#3-css-변수와-다크-모드-테마) / [style.css (L3-L29)](./css/style.css#L3-L29) |
| **Flexbox / Grid 레이아웃** | `.header { display: flex; justify-content: space-between }`, `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` | [4. Flexbox와 Grid 레이아웃](#4-flexbox와-grid-레이아웃) / [style.css (L70-L80)](./css/style.css#L70-L80), [L198-L202](./css/style.css#L198-L202) |
| **반응형 및 햄버거 메뉴** | `@media (min-width: 768px)`, `@media (min-width: 1024px)`, `nav.classList.toggle('active')` | [5. 모바일 퍼스트 반응형과 햄버거 메뉴](#5-모바일-퍼스트-반응형과-햄버거-메뉴) / [style.css (L364-L422)](./css/style.css#L364-L422), [main.js (L22-L38)](./js/main.js#L22-L38) |
| **다크 모드 상태 유지** | `let currentTheme`, `applyTheme(theme)`, `localStorage.getItem('theme')`, `localStorage.setItem('theme', currentTheme)` | [6. 다크 모드 토글과 로컬스토리지](#6-다크-모드-토글과-로컬스토리지) / [main.js (L41-L70)](./js/main.js#L41-L70) |
| **스크롤 인터랙션** | `window.scrollY > 60` (헤더), `window.scrollY > 300` (스크롤 탑), `new IntersectionObserver(..., { threshold: 0.2 })` | [7. 스크롤 이벤트와 스크롤 애니메이션](#7-스크롤-이벤트와-스크롤-애니메이션) / [main.js (L73-L113)](./js/main.js#L73-L113) |
| **폼 유효성 검사** | `event.preventDefault()`, `input.value.trim() === ''`, `emailPattern.test(email)`, `input.nextElementSibling`, `'input'` 이벤트 | [8. 폼 유효성 검사](#8-폼-유효성-검사) / [main.js (L116-L172)](./js/main.js#L116-L172) |
| **GitHub API 연동** | `async/await`, `fetch()`, `if (!response.ok) throw`, `try...catch`, `repos.map()`, 구조분해 할당, 템플릿 리터럴 | [9. GitHub API 연동과 상태별 UI](#9-github-api-연동과-상태별-ui) / [main.js (L176-L238)](./js/main.js#L176-L238) |
| **결과 리포트** | 상태 → 렌더링 흐름 4종, 개발 중 발생한 문제 원인 분석, Flexbox와 Grid 선택 근거, 스크린샷 | [10. 결과 리포트 (상태 흐름 및 트러블슈팅)](#10-결과-리포트-상태-흐름-및-트러블슈팅) |

## 1. 실행 방법 및 배포

* **개발 환경:** VS Code + Live Server, 최신 Chrome 브라우저 (외부 라이브러리 일체 미사용)

* **폴더 구조:** 역할별로 HTML, 스타일시트, 스크립트, 이미지를 분리했습니다.

```
├── index.html        # 메인 페이지
├── css/
│   └── style.css     # 스타일시트
├── js/
│   └── main.js       # JavaScript
├── images/
│   └── profile.jpg   # 프로필 이미지
└── screenshots/      # README용 스크린샷
```

* **로컬 실행:** VS Code에서 `index.html` 우클릭 → `Open with Live Server`

* **배포:** GitHub 저장소 `Settings` → `Pages` → `Deploy from a branch` → `main` / `/ (root)`

```
<!-- [index.html L7-L8] 외부 스타일시트 연결 및 defer 스크립트 연결 -->
<link rel="stylesheet" href="css/style.css">
<script src="js/main.js" defer></script>
```

* **`defer` 속성:** HTML을 끝까지 읽은 뒤에 JavaScript를 실행하므로, `querySelector`로 요소를 찾을 때 해당 요소가 이미 존재함을 보장합니다.

* **코드 스타일 규칙:** `var` 대신 `const`, `let`만 사용했고, HTML에 `onclick`이나 인라인 스타일(`style="..."`)을 쓰지 않고 모든 이벤트는 `addEventListener`로 연결했습니다.

## 2. 시맨틱 마크업 구조

전체 레이아웃을 `div`로만 감싸지 않고, 각 영역의 **역할**에 맞는 시맨틱 태그를 사용했습니다. 화면을 보지 못하는 사용자의 스크린 리더와 검색 엔진이 페이지 구조를 이해할 수 있도록 하기 위함입니다.

| 영역 | 태그 | 설계 기준 |
| :--- | :--- | :--- |
| 상단 띠 | `<header>` | 로고, 메뉴, 테마 버튼처럼 **모든 화면에서 공통으로** 쓰이는 머리 영역 |
| 메뉴 | `<nav>` | 다른 섹션으로 **이동하는 길 안내** 링크 모음 |
| 본문 | `<main>` | 페이지의 **핵심 내용**을 한 번만 감싸는 영역 |
| 각 주제 | `<section>` | Hero, About, Skills, Projects, Contact처럼 **제목을 가진 주제 단위** |
| 프로젝트 카드 | `<article>` | 혼자 떼어 놓아도 의미가 통하는 **독립된 콘텐츠** (JavaScript로 생성) |
| 바닥 | `<footer>` | 저작권, 소셜 링크 같은 **보조 정보** |

```
<!-- [index.html L77-L81] label과 input의 for-id 매칭 -->
<div class="form-group">
  <label for="name">이름</label>
  <input type="text" id="name" name="name" placeholder="이름을 입력하세요.">
  <span class="error-message" id="name-error"></span>
</div>
```

* **접근성:** 모든 이미지에 의미 있는 `alt`(`"송원진의 프로필 사진"`)를 작성했고, 아이콘만 있는 버튼(🌙, ☰, ↑)에는 `aria-label`로 역할을 설명했습니다.

## 3. CSS 변수와 다크 모드 테마

색상, 글꼴, 간격을 `:root`에 **CSS 변수**로 정의하고, 모든 스타일은 값을 직접 쓰지 않고 `var(--변수명)`으로 꺼내 쓰도록 설계했습니다. 그 결과 다크 모드에서는 `[data-theme="dark"]` 블록에서 **변수 값만 덮어쓰면** 페이지 전체 색상이 한 번에 바뀝니다.

```
/* [css/style.css L3-L29] 디자인 변수 및 다크 모드 변수 */
:root {
  --color-bg: #fbfbe8;
  --color-text: #222222;
  --color-primary: #ff6600;
  --color-border: #cccccc;
  --font-main: "Malgun Gothic", "Apple SD Gothic Neo", sans-serif;
  --font-size-base: 16px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 32px;
  --space-xl: 64px;
  --color-card: #ffffff;
}

[data-theme="dark"] {
  --color-bg: #1a1a1a;
  --color-text: #eeeeee;
  --color-card: #2a2a2a;
  --color-border: #444444;
}
```

* **선언 순서:** `:root`와 `[data-theme="dark"]`는 선택자 우선순위가 같기 때문에, **나중에 선언한 쪽이 이깁니다.** 따라서 다크 모드 블록을 반드시 `:root` **아래**에 배치했습니다.

## 4. Flexbox와 Grid 레이아웃

**한 줄(1차원)** 배치에는 Flexbox를, **행과 열(2차원)** 배치에는 Grid를 사용했습니다.

```
/* [css/style.css L70-L80] 네비게이션: Flexbox (로고 왼쪽, 메뉴/버튼 오른쪽) */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg);
  transition: background-color 0.3s, box-shadow 0.3s;
}
```

```
/* [css/style.css L198-L202] Projects 카드: Grid (auto-fit + minmax 반응형) */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px,1fr));
  gap: var(--space-lg)
}
```

* **`repeat(auto-fit, minmax(280px, 1fr))`:** 카드 한 장이 최소 280px을 유지할 수 있는 만큼 열 개수를 **자동으로** 정하고, 남는 공간은 `1fr`씩 똑같이 나눕니다. 덕분에 미디어 쿼리 없이도 **3열 → 2열 → 1열**로 자연스럽게 바뀝니다.

* **시각 효과:** 버튼, Skills 태그, 프로젝트 카드에 `:hover` + `transition`을 적용했고, 카드에는 `box-shadow`로 입체감을 주었습니다. ([style.css L155-L179](./css/style.css#L155-L179), [L207-L218](./css/style.css#L207-L218))

## 5. 모바일 퍼스트 반응형과 햄버거 메뉴

기본 스타일을 **모바일 기준**으로 작성하고, `min-width` 미디어 쿼리로 넓은 화면의 규칙을 **덧붙이는** 방식으로 설계했습니다. 미디어 쿼리는 기본 스타일을 덮어써야 하므로 파일의 **맨 아래**에 배치했습니다.

| 화면 너비 | 적용 규칙 | 결과 |
| :--- | :--- | :--- |
| ~767px (모바일) | 기본 스타일 | 메뉴 숨김, ☰ 버튼 표시, About 세로 배치 |
| 768px~ (태블릿) | 기본 + `@media (min-width: 768px)` | 메뉴 표시, ☰ 숨김, About 사진 왼쪽·글 오른쪽 |
| 1024px~ (데스크톱) | 기본 + 768px + `@media (min-width: 1024px)` | 콘텐츠 최대 너비 1100px, `margin: 0 auto`로 가운데 정렬 |

```
/* [css/style.css L396-L413] 태블릿 이상: 메뉴 표시, 햄버거 숨김 */
@media (min-width: 768px) {
  .about-content {
    flex-direction: row;
    align-items: center;
  }

  .profile-img {
    flex-shrink: 0;
  }

  .nav {
    display: block;
  }

  .hamburger {
    display: none;
  }
}
```

```
// [js/main.js L22-L38] 햄버거 메뉴 토글 및 메뉴 클릭 시 닫기
hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
 
    if(nav.classList.contains('active')) {
        hamburger.textContent = '✕';
    } else {
        hamburger.textContent= '☰';
    }
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        hamburger.textContent = '☰';
    });
});
```

* **역할 분담:** JavaScript는 `active` 클래스를 붙였다 떼는 일만 하고, 메뉴를 실제로 펼치는 모양은 CSS의 `.nav.active` 규칙([style.css L364-L381](./css/style.css#L364-L381))이 담당합니다.

* **부드러운 스크롤:** `html { scroll-behavior: smooth; }`([style.css L41-L43](./css/style.css#L41-L43))로 메뉴 클릭 시 해당 섹션까지 부드럽게 이동하고, sticky 헤더에 제목이 가려지지 않도록 `scroll-margin-top: 70px`을 적용했습니다.

## 6. 다크 모드 토글과 로컬스토리지

현재 테마를 `currentTheme` **상태 변수**로 관리하고, 화면 반영은 `applyTheme()` 함수가 전담하도록 분리했습니다. 버튼 클릭 시 **상태만 바꾸고**, 화면은 상태를 보고 다시 그리는 구조입니다.

```
// [js/main.js L41-L70] 다크 모드: 상태 → 렌더링 → 저장
const applyTheme = (theme) => {
    if (theme == 'dark') {
        root.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        root.removeAttribute('data-theme');
        themeToggle.textContent= '🌙';
    }

};

let currentTheme= 'light';

const savedTheme = localStorage.getItem('theme');
if (savedTheme == 'dark') {
    currentTheme = 'dark';
}

applyTheme(currentTheme);

themeToggle.addEventListener('click', () => {
    if(currentTheme === 'dark') {
        currentTheme = 'light';
    } else {
        currentTheme = 'dark';
    }

    applyTheme(currentTheme);
    localStorage.setItem('theme',currentTheme);
});
```

* **상태 유지 원리:** 클릭할 때 `localStorage.setItem()`으로 테마를 **기록**하고, 페이지를 열 때 `localStorage.getItem()`으로 **읽어 와서** 새로고침 후에도 설정이 유지됩니다.

## 7. 스크롤 이벤트와 스크롤 애니메이션

| 기능 | 기준값 | 구현 방식 |
| :--- | :--- | :--- |
| 네비게이션 스타일 변경 | 스크롤 **60px** 이상 | `header`에 `scrolled` 클래스 추가 → 배경색 변경 + 그림자 |
| 스크롤 탑 버튼 | 스크롤 **300px** 이상 | 버튼에 `show` 클래스 추가 → 등장, 클릭 시 `window.scrollTo({ top: 0, behavior: 'smooth' })` |
| 스크롤 애니메이션 | threshold **0.2** | 섹션의 20%가 화면에 들어오면 `visible` 클래스 추가 → 아래에서 떠오르며 등장 |

```
// [js/main.js L73-L90] 스크롤 위치에 따른 클래스 추가/제거
const handleScroll = () => {
 const scrollPosition = window.scrollY;

 if (scrollPosition > 60) {
    header.classList.add('scrolled');
 } else {
    header.classList.remove('scrolled')
 }

 if(scrollPosition > 300) {
    scrollTopBtn.classList.add('show');
 } else {
    scrollTopBtn.classList.remove('show');
 }
};

window.addEventListener('scroll', handleScroll);
handleScroll();
```

```
// [js/main.js L100-L113] Intersection Observer 스크롤 애니메이션
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
});

fadeElements.forEach((element) => {
    observer.observe(element);
});
```

* **`toggle` 대신 `add`/`remove`:** `scroll` 이벤트는 1초에도 수십 번 발생하므로, 부를 때마다 뒤집는 `toggle`을 쓰면 클래스가 계속 깜빡입니다. 조건(`if`)을 직접 확인한 뒤 `add`/`remove`로 상태를 확정했습니다.

* **Intersection Observer 사용 이유:** `scroll` 이벤트로 섹션 위치를 매번 계산하는 대신, 브라우저가 화면 진입 순간에만 알려 주므로 효율적입니다. 한 번 등장한 섹션은 `unobserve()`로 감시를 종료했습니다.

## 8. 폼 유효성 검사

이름, 이메일, 메시지의 **필수값 검사**와 **이메일 형식 검사**를 직접 구현했습니다. HTML 폼에는 `novalidate`를 지정해 브라우저 기본 검사를 끄고 JavaScript로 처리했습니다.

```
// [js/main.js L116-L145] 빈칸 검사 → 이메일 형식 검사 (2단계 심사)
const validateRequired = (input) => {
    const errorMessage = input.nextElementSibling;

    if(input.value.trim() === '') {
        errorMessage.textContent = '필수 입력 항목입니다.';
        return false;
    }

    errorMessage.textContent = '';
    return true;
}

const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
};

const validateEmail = (input) => {
    if(!validateRequired(input)) {
        return false;
    }
    const errorMessage = input.nextElementSibling;

    if(!isValidEmail(input.value.trim())) {
        errorMessage.textContent = '올바른 이메일 형식이 아닙니다. (예: example@email.com)';
        return false;
    }

    return true;
};
```

```
// [js/main.js L147-L160] 제출 시 기본 동작 방지 및 성공 메시지
contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateRequired(nameInput);
    const isEmailValid = validateEmail(emailInput);
    const isMessageValid = validateRequired(messageInput);

    if(isNameValid && isEmailValid && isMessageValid) {
        formSuccess.textContent = '메시지가 전송되었습니다! 감사합니다 😊';
        contactForm.reset();
    } else {
        formSuccess.textContent = '';
    }
});
```

* **`event.preventDefault()`:** 폼 제출 시 페이지가 새로고침되는 기본 동작을 막아, 에러 메시지와 성공 메시지가 화면에 남도록 했습니다.

* **에러 메시지 위치:** `input.nextElementSibling`(입력칸의 바로 다음 형제 요소)으로 각 입력칸 **바로 아래**의 에러 칸을 찾아 표시합니다.

* **검사 순서:** 빈 이메일 칸에 "형식이 틀렸다"는 메시지가 뜨지 않도록, `validateEmail()`은 필수값 검사를 **먼저** 통과해야 형식 검사를 진행합니다.

* **세 칸을 각각 변수에 담은 이유:** `&&`는 앞에서 `false`가 나오면 뒤를 검사하지 않기 때문에, 미리 세 칸을 모두 검사해 두어 에러를 **한꺼번에** 보여 줍니다.

* **실시간 검사:** 각 입력칸에 `'input'` 이벤트를 연결해, 글자가 바뀔 때마다 즉시 다시 검사합니다. ([main.js L162-L172](./js/main.js#L162-L172))

## 9. GitHub API 연동과 상태별 UI

`https://api.github.com/users/Wonjin101/repos`에서 저장소 목록을 가져와 Projects 섹션에 카드로 렌더링하며, **로딩 / 성공 / 에러 / 빈 상태**를 각각 UI로 표현했습니다.

```
// [js/main.js L178-L197] 구조분해 할당 + 템플릿 리터럴 + map으로 카드 렌더링
const createRepoCard = (repo) => {
  const { name, description, stargazers_count, language, html_url } = repo;

  return `
    <article class="project-card">
      <h3 class="project-title">${name}</h3>
      <p class="project-desc">${description || '설명이 없습니다.'}</p>
      <div class="project-meta">
        <span>⭐ ${stargazers_count}</span>
        <span>${language || '기타'}</span>
      </div>
      <a href="${html_url}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
};

const renderRepos = (repos) => {
  const cardsHTML = repos.map((repo) => createRepoCard(repo));
  projectsGrid.innerHTML = cardsHTML.join('');
};
```

```
// [js/main.js L203-L236] fetch + async/await + try/catch 상태 처리
const fetchRepos = async () => {
  projectsGrid.innerHTML = '';
  showStatus(`
    <div class="spinner"></div>
    <p>프로젝트를 불러오는 중...</p>
  `);

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`);

    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }

    const repos = await response.json();

    if (repos.length === 0) {
      showStatus('<p>표시할 프로젝트가 없습니다.</p>');
      return;
    }

    showStatus('');
    renderRepos(repos);
  } catch (error) {
    console.error(error);
    showStatus(`
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn btn-primary" id="retry-btn">다시 시도</button>
    `);

    const retryBtn = document.querySelector('#retry-btn');
    retryBtn.addEventListener('click', fetchRepos);
  }
};
```

| 상태 | 조건 | UI |
| :--- | :--- | :--- |
| ⏳ 로딩 | 요청 직후 | CSS `@keyframes` 스피너 + "프로젝트를 불러오는 중..." |
| ✅ 성공 | `response.ok` 이고 저장소 1개 이상 | 저장소 카드 목록 (Grid) |
| 📭 빈 상태 | `repos.length === 0` | "표시할 프로젝트가 없습니다" |
| ❌ 에러 | `!response.ok` (404, 403 레이트 리밋) 또는 네트워크 오류 | "프로젝트를 불러올 수 없습니다" + 다시 시도 버튼 |

* **`throw`가 필요한 이유:** `fetch()`는 404나 403 응답을 받아도 스스로 에러를 발생시키지 않습니다. 따라서 `response.ok`를 확인해 직접 `throw`하여 `catch` 블록으로 보냈습니다.

* **레이트 리밋(403) 대응:** 인증 없이 호출 시 시간당 60회 제한이 있으며, 초과 시 받는 403 응답도 `!response.ok` 조건에 걸려 에러 상태 UI가 표시됩니다.

* **다시 시도 버튼:** 버튼이 `innerHTML`로 **에러 발생 시점에 새로 생성**되므로, 페이지 로드 시점이 아니라 `catch` 블록 안에서 찾아 `fetchRepos`를 다시 연결했습니다.

## 10. 결과 리포트 (상태 흐름 및 트러블슈팅)

### 10.1 이벤트 → 상태 변경 → 화면 업데이트 흐름

| 이벤트 | 상태 변경 | 화면 업데이트 |
| :--- | :--- | :--- |
| 다크 모드 버튼 클릭 | `currentTheme`: `'light'` ↔ `'dark'` | `<html>`에 `data-theme` 적용 → CSS 변수 교체 → 전체 색상 변경 |
| 페이지 로드 / 다시 시도 클릭 | 로딩 → 성공 / 빈 상태 / 에러 | Projects 섹션의 스피너, 카드 목록, 메시지 전환 |
| 폼 입력 / 제출 | 각 입력칸의 유효성 (`true` / `false`) | 입력칸 아래 에러 메시지 표시 / 숨김, 성공 메시지 |
| 햄버거 버튼 클릭 | `nav`의 `active` 클래스 유무 | 모바일 메뉴 열림 / 닫힘, 아이콘 ☰ ↔ ✕ |

모든 기능에서 JavaScript는 **상태(변수 또는 클래스)만 변경**하고, 실제 모양은 CSS 규칙이나 렌더링 함수가 상태를 보고 결정하도록 역할을 분리했습니다. 이는 이후 학습할 React의 "상태가 바뀌면 화면이 다시 그려진다"는 개념의 기초가 됩니다.

### 10.2 개발 중 발생한 문제 원인 분석 및 해결

개발 과정에서 발생한 문제를 **① 경로·파일 문제, ② 문법·오타 문제, ③ 스타일 적용 문제**의 3가지로 분리하여 진단하고 해결했습니다.

1. **경로 및 파일 문제 (`net::ERR_FILE_NOT_FOUND`):**

   * 콘솔에 `Failed to load resource: net::ERR_FILE_NOT_FOUND`와 함께 `main.js:1`이 표시되어, HTML이 `js/main.js` 경로에서 파일을 찾지 못하고 있음을 확인했습니다.

   * 폴더 구조와 파일 이름(확장자 포함)을 `<script src="js/main.js">` 경로와 정확히 일치시켜 해결했고, 이후 Live Server(`http://127.0.0.1:5500`)로 실행하는 것을 원칙으로 했습니다.

2. **문법 및 오타 문제 (`404 Not Found`, `TypeError`):**

   * GitHub API가 `404 Not Found`를 반환해 아이디를 의심했으나, 응답의 `documentation_url`이 사용자 저장소 목록 API를 가리키는 것으로 보아 **주소 형식은 맞고 아이디 부분만 잘못 전달**되고 있음을 추론했습니다. 원인은 주소를 작은따옴표(`'`)로 감싸 `${GITHUB_USERNAME}`이 값으로 치환되지 않고 **글자 그대로** 전송된 것이었으며, 백틱(`` ` ``)으로 바꿔 템플릿 리터럴이 동작하도록 수정했습니다.

   * 라이트 모드로 돌아갈 때 `Uncaught TypeError: root.removetAttribute is not a function`이 발생했습니다. 에러 메시지에서 존재하지 않는 함수 이름(`removetAttribute`)을 확인하고 `removeAttribute`로 수정했으며, 이후 긴 메서드 이름은 VS Code 자동완성을 사용했습니다.

3. **스타일 적용 문제 (sticky 미동작, 링크 기본 색상):**

   * `position: sticky`를 작성했음에도 헤더가 스크롤과 함께 사라지는 문제가 있었으며, 파일을 **저장하지 않은 상태**였음을 확인하고 해결했습니다.

   * 배포 후 메뉴 링크가 브라우저 기본 색상(파란색)으로 표시되어, 개발자 도구에서 확인한 결과 `.nav-link` 규칙이 **CSS에 누락**되어 있었습니다. 규칙을 추가해 `css/` 폴더에 다시 업로드하고, 브라우저 캐시를 무시하는 강력 새로고침(`Ctrl + Shift + R`)으로 반영을 확인했습니다.

### 10.3 Flexbox와 Grid 선택 근거

| 구분 | Flexbox | Grid |
| :--- | :--- | :--- |
| 배치 방향 | 1차원 (한 줄로 가로 또는 세로) | 2차원 (행과 열을 동시에) |
| 적합한 경우 | 요소들을 **한 줄로** 늘어세울 때 | 크기가 같은 요소를 **바둑판처럼** 맞출 때 |
| 본 프로젝트 적용 | 헤더, 메뉴, 버튼 묶음, Skills 태그, 폼, Footer | Projects 카드 목록 |
| 일상 비유 | 인스타그램 프로필의 "게시물 · 팔로워 · 팔로잉" 한 줄 | 인스타그램의 3열 게시물 목록 |

Skills 태그는 `flex-wrap: wrap`으로 여러 줄이 되지만 줄마다 개수가 달라도 자연스러운 반면, 프로젝트 카드는 크기가 같아야 정돈되어 보이므로 칸이 정확히 맞는 Grid를 선택했습니다.

### 10.4 스크린샷

**데스크톱**

![데스크톱 화면](screenshots/desktop.png)

**모바일**

![모바일 화면](screenshots/mobile.png)

**다크 모드**

![다크 모드 화면](screenshots/dark.png)

### 📈 향후 개선 방향

현재 구현은 미션의 필수 요구사항을 충족하며, 다음과 같은 방향으로 확장할 수 있습니다.

1. **프로젝트 언어별 필터링 (`array.filter()`)**
   * `repos.filter((repo) => repo.language === 'JavaScript')`처럼 필터 상태를 두고, 필터 버튼 클릭 → 필터 상태 변경 → 프로젝트 목록 재렌더링 흐름을 추가할 수 있습니다.
2. **시스템 다크 모드 감지 (`prefers-color-scheme`)**
   * 저장된 테마가 없을 때 `window.matchMedia('(prefers-color-scheme: dark)')`로 운영체제 설정을 따르도록 초기 상태를 정할 수 있습니다.
3. **API 레이트 리밋 완화 (응답 캐싱)**
   * 받아 온 저장소 목록을 `sessionStorage`에 잠시 저장해 두면, 새로고침할 때마다 API를 다시 호출하지 않아 시간당 60회 제한에 덜 걸립니다.
4. **안전한 렌더링**
   * 외부 데이터를 `innerHTML`에 그대로 넣으면 의도치 않은 HTML이 해석될 수 있으므로, 저장소 설명처럼 사용자가 작성한 글은 `textContent`로 넣거나 특수 문자를 변환(escape)한 뒤 렌더링하는 방식으로 개선할 수 있습니다.
