// 1. 연결 확인
console.log('main.js 연결 완료!');

// 2. 요소 찾기
const hamburger = document.querySelector('#hamburger');
const nav = document.querySelector('#nav');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;
const header = document.querySelector('#header');
const scrollTopBtn = document.querySelector('#scroll-top');
const fadeElements = document.querySelectorAll('.fade-in');
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formSuccess = document.querySelector('#form-success');
const projectsGrid = document.querySelector('#projects-grid');
const projectsStatus = document.querySelector('#projects-status');

// 3. 햄버거 메뉴 열고 닫기
hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
 
    if(nav.classList.contains('active')) {
        hamburger.textContent = '✕';
    } else {
        hamburger.textContent= '☰';
    }
});

// 4. 메뉴 항목을 누르면 메뉴 닫기
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        hamburger.textContent = '☰';
    });
});

// 5. 다크 모드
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

// 6. 스크롤 이벤트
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

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top:0,
        behavior: 'smooth',
    });
});

// 7. 스크롤 애니메이션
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

// 8. 폼 유효성 검사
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

nameInput.addEventListener('input', () => {
    validateRequired(nameInput);
});

emailInput.addEventListener('input', () => {
    validateEmail(emailInput);
});

messageInput.addEventListener('input', () => {
    validateRequired(messageInput);
});

// 9. GitHub API
// 9. GitHub API
const GITHUB_USERNAME = 'Wonjin101';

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

const showStatus = (html) => {
  projectsStatus.innerHTML = html;
};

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

fetchRepos();