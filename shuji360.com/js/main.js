/* ========================================
   SHUJI 述己 - 公共组件 / 交互逻辑
   ======================================== */

// --- 注入导航栏 ---
function injectNav() {
  const navHTML = `
    <nav class="nav" id="navbar">
      <a href="index.html" class="nav-logo">SHUJI<span class="dot">.</span></a>
      <ul class="nav-menu" id="navMenu">
        <li><a href="index.html">首页</a></li>
        <li><a href="products.html">产品</a></li>
        <li><a href="careers.html">招贤纳士</a></li>
        <li><a href="about.html">关于</a></li>
      </ul>
      <div class="nav-actions">
        <button class="icon-btn theme-toggle" id="themeToggle" aria-label="切换深色模式">
          <svg class="theme-icon-light" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
          <svg class="theme-icon-dark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button class="icon-btn" aria-label="搜索">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
        <button class="icon-btn" aria-label="用户">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </button>
        <button class="hamburger" id="hamburger" aria-label="菜单">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `;
  document.body.insertAdjacentHTML('afterbegin', navHTML);
}

// --- 注入页脚 ---
function injectFooter() {
  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-slogan">述己<span class="dot">.</span> SHUJI</div>
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">SHUJI<span style="color:var(--color-accent-red)">.</span></div>
            <p>述己是由一群有趣的设计师创立的时尚生活品牌。<br>聚焦于人们生活中的2m²，用产品在这2m²创造万千变化的体验。</p>
            <div class="footer-social">
              <a href="#" aria-label="微信">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.952-7.062-6.122zm-2.18 2.769c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982z"/></svg>
              </a>
              <a href="#" aria-label="微博">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zm-1.426-8.158c-2.704.073-4.727 1.37-4.521 2.896.205 1.526 2.181 2.706 4.885 2.631 2.704-.076 4.728-1.372 4.521-2.898-.206-1.525-2.18-2.704-4.885-2.629zm8.09-5.132c.307-.058.607-.108.896-.15 1.948-.287 3.38.584 4.098 2.088.41.875.48 2.034-.004 2.94-.149.281-.368.504-.607.664.082.652-.175 1.437-.645 1.97-.616.697-1.544 1.067-2.468 1.031.204.907-.166 1.693-.737 2.182-.465.398-1.108.56-1.87.484-.559-.055-.813-.116-1.248-.38.345-.306.618-.78.655-1.246.05-.641-.339-1.29-.95-1.587-.936-.454-2.2-.33-3.105.338-.903.667-1.234 1.767-.792 2.614.166.314.395.552.656.72.138.09.283.17.434.235-1.256.16-2.508-.14-3.372-.899-.919-.808-1.294-2.055-1.102-3.367.202-1.388 1.069-2.657 2.234-3.352.87-.519 2.015-.756 3.17-.693zM5.668 6.72c.9-1.299 2.487-2.148 4.03-2.148.947 0 1.88.29 2.687.835l-.593.639a4.93 4.93 0 0 0-2.424-.644 4.85 4.85 0 0 0-3.536 1.566l-.644-.59c.142-.168.29-.33.48-.49v.832zm1.102 1.17a3.14 3.14 0 0 1 2.564-1.365c.6 0 1.19.18 1.694.524l-.489.527a2.36 2.36 0 0 0-1.447-.493 2.3 2.3 0 0 0-1.887.958l-.616-.566c.055-.07.112-.137.181-.203v.618zm4.975-5.232c1.884.022 3.63.852 4.769 2.185l-.596.57a5.32 5.32 0 0 0-4.195-1.927 5.4 5.4 0 0 0-1.814.32l.06-.78c.26-.12.543-.213.843-.273a5.6 5.6 0 0 1 .933-.095z"/></svg>
              </a>
              <a href="#" aria-label="小红书">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12s2-4 4-4 4 4 4 4-2 4-4 4-4-4-4-4z"/><circle cx="12" cy="12" r="2"/></svg>
              </a>
              <a href="#" aria-label="抖音">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.89a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.27 6.27 0 0 0-1-.05A6.26 6.26 0 0 0 6 15.63a6.26 6.26 0 0 0 8.62 5.62 6.1 6.1 0 0 0 3.18-3.43 6.5 6.5 0 0 0 .35-2.17V8.08A8.28 8.28 0 0 0 24 9.77V6.5a5 5 0 0 1-4.41.19z"/></svg>
              </a>
            </div>
          </div>
          <div class="footer-col">
            <h4>产品</h4>
            <a href="products.html">全部产品</a>
            <a href="products.html">办公 2㎡</a>
            <a href="products.html">美妆 2㎡</a>
            <a href="products.html">拼搭 2㎡</a>
          </div>
          <div class="footer-col">
            <h4>支持</h4>
            <a href="about.html">关于我们</a>
            <a href="about.html">联系我们</a>
            <a href="careers.html">招贤纳士</a>
            <a href="about.html">常见问题</a>
          </div>
          <div class="footer-col">
            <h4>关注</h4>
            <a href="about.html">品牌故事</a>
            <a href="about.html">新闻动态</a>
            <a href="about.html">设计共创</a>
            <a href="careers.html">加入我们</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>Copyright © SHUJI All Rights Reserved.</span>
          <a href="https://beian.miit.gov.cn/">粤ICP备2026087214号-1</a>
        </div>
      </div>
    </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// --- 回到顶部按钮 ---
function injectBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="m18 15-6-6-6 6"/></svg>';
  btn.setAttribute('aria-label', '回到顶部');
  document.body.appendChild(btn);
  
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- 导航滚动效果 ---
function initNavScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// --- 当前页面导航高亮 ---
function initNavActive() {
  const path = window.location.pathname;
  const links = document.querySelectorAll('.nav-menu a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (path.endsWith(href) || (href === 'index.html' && (path === '/' || path.endsWith('/') || path.endsWith('index.html')))) {
      link.classList.add('active');
    }
  });
}

// --- 移动端汉堡菜单 ---
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  let scrollY = 0;

  const openMenu = () => {
    scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add('menu-open');
    hamburger.classList.add('active');
    navMenu.classList.add('open');
  };

  const closeMenu = () => {
    document.body.classList.remove('menu-open');
    document.body.style.top = '';
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    window.scrollTo(0, scrollY);
  };
  
  hamburger.addEventListener('click', () => {
    if (navMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });
  
  // 点击菜单项关闭
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// --- 滚动渐入动画 ---
function initScrollFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// --- 图片懒加载完成后添加 loaded 类 ---
function initImageLoaded() {
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'));
      img.addEventListener('error', () => img.classList.add('loaded'));
    }
  });
}

// --- 数字滚动动画 ---
function initCounterAnimation() {
  const stats = document.querySelectorAll('.stat-number');
  if (!stats.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent || '';
        const match = text.match(/^(\d+)/);
        if (match) {
          const target = parseInt(match[1]);
          const suffix = text.replace(/^\d+/, '');
          let current = 0;
          const duration = 1500;
          const step = Math.ceil(target / (duration / 30));
          
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.innerHTML = current + suffix;
          }, 30);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  stats.forEach(stat => observer.observe(stat));
}

// --- 视差效果 ---
function initParallax() {
  const heroBg = document.querySelector('.hero-slide.active .hero-slide-bg');
  if (!heroBg) return;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
    }
  });
}

// --- 首页轮播 ---
function initHeroCarousel() {
  const carousel = document.querySelector('.hero-carousel');
  if (!carousel) return;
  
  const slides = carousel.querySelectorAll('.hero-slide');
  const dots = carousel.querySelectorAll('.hero-dot');
  const prevBtn = carousel.querySelector('.hero-prev');
  const nextBtn = carousel.querySelector('.hero-next');
  let current = 0;
  let interval;
  
  function goTo(idx) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }
  
  function startAuto() {
    stopAuto();
    interval = setInterval(next, 5000);
  }
  
  function stopAuto() {
    clearInterval(interval);
  }
  
  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); startAuto(); });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAuto(); });
  });
  
  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);
  
  startAuto();
}

// --- 按钮光斑跟随 ---
function initButtonGlow() {
  document.querySelectorAll('.btn-glow').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--mx', x + '%');
      btn.style.setProperty('--my', y + '%');
    });
  });
}

// --- 导航栏暗色模式切换 ---
function initNavDarkMode() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const darkSections = document.querySelectorAll('.section-dark');
  if (!darkSections.length) return;
  const observer = new IntersectionObserver((entries) => {
    // 手动深色模式下不需要切换
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
      nav.classList.remove('nav-dark');
      return;
    }
    const anyDarkVisible = entries.some(e => e.isIntersecting);
    if (anyDarkVisible) {
      nav.classList.add('nav-dark');
    } else {
      nav.classList.remove('nav-dark');
    }
  }, { threshold: 0.15, rootMargin: '-72px 0px 0px 0px' });
  darkSections.forEach(s => observer.observe(s));
}

// --- 初始化 ---
document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  injectBackToTop();
  initNavScroll();
  initNavActive();
  initHamburger();
  initScrollFadeIn();
  initImageLoaded();
  initCounterAnimation();
  initHeroCarousel();
  initParallax();
  initButtonGlow();
  initNavDarkMode();
  initPageTransition();
  initThemeToggle();
});

// --- 深色模式切换 ---
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  
  // 读取已保存的主题
  const saved = localStorage.getItem('shuji-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  
  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('shuji-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('shuji-theme', 'dark');
    }
  });
}

// --- 页面过渡动画 ---
function initPageTransition() {
  // 创建过渡遮罩
  const overlay = document.createElement('div');
  overlay.className = 'page-transition-overlay';
  document.body.appendChild(overlay);

  // 拦截所有内部链接点击
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('javascript:')) return;
    // 是本站内部页面链接
    e.preventDefault();
    overlay.classList.add('active');
    setTimeout(() => {
      window.location.href = href;
    }, 350);
  });
}
