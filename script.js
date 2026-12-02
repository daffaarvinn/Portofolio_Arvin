/**
 * Portfolio Daffa Arvin Karkasa - Core JavaScript
 * Intro Multibahasa, Navigasi responsif, Modal Sertifikat, dan Form Kontak
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Multilingual "Hello" Intro Loader (~5 Detik) ---
  const introScreen = document.getElementById('intro-screen');
  const helloText = document.getElementById('hello-text');
  const helloLang = document.getElementById('hello-lang');
  const skipIntroBtn = document.getElementById('skip-intro');

  const greetings = [
    { text: 'Halo', lang: 'Indonesia' },
    { text: 'Hello', lang: 'English' },
    { text: 'Bonjour', lang: 'Français' },
    { text: 'こんにちは', lang: 'Japanese' },
    { text: 'Ciao', lang: 'Italiano' },
    { text: '안녕하세요', lang: 'Korean' },
    { text: 'Guten Tag', lang: 'Deutsch' },
    { text: 'مرحباً', lang: 'Arabic' },
    { text: 'Namaste', lang: 'Hindi' },
    { text: 'Welcome', lang: 'Selamat Datang' }
  ];

  let currentIdx = 0;
  let introDismissed = false;

  function dismissIntro() {
    if (introDismissed) return;
    introDismissed = true;
    introScreen.classList.add('intro-hidden');
    document.body.classList.remove('overflow-hidden');
  }

  // Prevent scrolling during intro
  document.body.classList.add('overflow-hidden');

  // Ganti kata setiap 460ms agar total durasi pas ~5 detik
  const greetingInterval = setInterval(() => {
    currentIdx++;
    if (currentIdx < greetings.length) {
      helloText.textContent = greetings[currentIdx].text;
      helloText.classList.remove('hello-word');
      void helloText.offsetWidth; // Reflow for restart animation
      helloText.classList.add('hello-word');
      if (helloLang) helloLang.textContent = greetings[currentIdx].lang;
    } else {
      clearInterval(greetingInterval);
      setTimeout(dismissIntro, 500); // Jeda sebelum slide-up
    }
  }, 460);

  if (skipIntroBtn) {
    skipIntroBtn.addEventListener('click', () => {
      clearInterval(greetingInterval);
      dismissIntro();
    });
  }

  // Fallback auto dismiss setelah 6 detik
  setTimeout(() => {
    clearInterval(greetingInterval);
    dismissIntro();
  }, 6000);

  // --- 2. Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuIcon.classList.toggle('fa-bars');
      menuIcon.classList.toggle('fa-xmark');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.add('fa-bars');
        menuIcon.classList.remove('fa-xmark');
      });
    });
  }

  // --- 3. Active Nav Link on Scroll (ScrollSpy) ---
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --- 4. Certificate Lightbox Modal ---
  const certModal = document.getElementById('cert-modal');
  const certModalImg = document.getElementById('cert-modal-img');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalIssuer = document.getElementById('cert-modal-issuer');
  const certModalClose = document.getElementById('cert-modal-close');

  window.openCertModal = function(imgSrc, title, issuer) {
    if (!certModal) return;
    certModalImg.src = imgSrc;
    certModalTitle.textContent = title;
    certModalIssuer.textContent = issuer;
    certModal.classList.remove('hidden');
    certModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  };

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.add('hidden');
    certModal.classList.remove('flex');
    certModalImg.src = '';
    document.body.classList.remove('overflow-hidden');
  }

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertModal();
  });

  // --- 5. Contact Form Submission ---
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      
      formFeedback.classList.remove('hidden', 'text-red-400');
      formFeedback.classList.add('text-amber-400');
      formFeedback.innerHTML = `✓ Terima kasih <strong>${name}</strong>, pesan Anda berhasil terkirim!`;
      contactForm.reset();

      setTimeout(() => {
        formFeedback.classList.add('hidden');
      }, 5000);
    });
  }
});
