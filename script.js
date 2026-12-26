// Splash / Preloader Screen
const preloader = document.getElementById('preloader');
const preloaderBar = document.getElementById('preloaderBar');
const preloaderText = document.getElementById('preloaderText');

if (preloader) {
  let progress = 0;
  document.body.style.overflow = 'hidden';

  const statusMessages = [
    'Menyiapkan jejak kenangan...',
    'Membuka arsip Sumbing & Ciremai...',
    'Selamat datang di Alamantra.',
  ];

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      if (preloaderBar) preloaderBar.style.width = '100%';
      if (preloaderText) preloaderText.textContent = statusMessages[2];

      setTimeout(() => {
        preloader.classList.add('hidden-splash');
        document.body.style.overflow = '';
      }, 320);
      return;
    }

    if (preloaderBar) preloaderBar.style.width = `${progress}%`;
    if (preloaderText && progress > 45) {
      preloaderText.textContent = statusMessages[1];
    }
  }, 110);
}

// Mobile side drawer toggle
const menuBtn = document.getElementById('menuBtn');
const menuBtnLabel = document.getElementById('menuBtnLabel');
const mobileMenu = document.getElementById('mobileMenu');
const mobileBackdrop = document.getElementById('mobileBackdrop');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');

function openDrawer() {
  if (!mobileMenu || !mobileBackdrop) return;
  mobileMenu.classList.add('open');
  mobileBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (menuBtn) {
    menuBtn.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
  }
  if (menuBtnLabel) menuBtnLabel.textContent = 'Tutup';
}

function closeDrawer() {
  if (!mobileMenu || !mobileBackdrop) return;
  mobileMenu.classList.remove('open');
  mobileBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (menuBtn) {
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menuBtnLabel) menuBtnLabel.textContent = 'Menu';
}

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });
}

if (closeDrawerBtn) {
  closeDrawerBtn.addEventListener('click', closeDrawer);
}

if (mobileBackdrop) {
  mobileBackdrop.addEventListener('click', closeDrawer);
}

if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

// Smooth scroll reveal using IntersectionObserver
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((el) => revealObserver.observe(el));

// Gallery filter tabs
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    galleryItems.forEach((item) => {
      const cat = item.dataset.category;
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Expedition Story Modal Data
const storyData = {
  sumbing: {
    badge: 'Ekspedisi I • 3.371 mdpl • Jawa Tengah',
    title: 'Gunung Sumbing — Ujian di Atas Awan',
    img: 'assets/sumbing.jpg',
    body:
      'Pendakian Gunung Sumbing menjadi salah satu perjalanan paling berkesan bagi Alamantra. Tanjakan yang terasa tak ada habisnya, udara malam yang menusuk tulang, dan saling menyemangati di setiap pos membuat kami benar-benar merasakan arti sebuah tim. Saat fajar akhirnya pecah di punggungan puncak, semua rasa lelah seketika berubah menjadi syukur dan tawa.',
    highlights: [
      '• Summit attack dini hari menembus angin dingin puncak.',
      '• Hamparan samudra awan keemasan yang spektakuler.',
      '• Kebersamaan hangat saat beristirahat di camp.',
    ],
  },
  ciremai: {
    badge: 'Ekspedisi II • 3.078 mdpl • Jawa Barat',
    title: 'Gunung Ciremai — Atap Jawa Barat',
    img: 'assets/ciremai.jpg',
    body:
      'Di Gunung Ciremai, Alamantra kembali diuji lewat jalur hutan yang lebat dan bebatuan terjal menjelang bibir kawah. Setiap langkah terasa lebih ringan karena candaan di sepanjang perjalanan. Berdiri di puncak tertinggi Jawa Barat sambil melihat kawah megah di balik kabut pagi adalah kenangan yang akan selalu kami simpan.',
    highlights: [
      '• Menyusuri hutan asri menuju batas vegetasi puncak.',
      '• Pemandangan bibir kawah Ciremai yang megah di pagi hari.',
      '• Pulang dengan selamat membawa segudang cerita baru.',
    ],
  },
};

const storyModal = document.getElementById('storyModal');
const closeStoryModal = document.getElementById('closeStoryModal');
const storyImg = document.getElementById('storyImg');
const storyBadge = document.getElementById('storyBadge');
const storyTitle = document.getElementById('storyTitle');
const storyBody = document.getElementById('storyBody');
const storyHighlights = document.getElementById('storyHighlights');

document.querySelectorAll('.open-story-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.story;
    const data = storyData[key];
    if (!data) return;

    storyImg.src = data.img;
    storyImg.alt = data.title;
    storyBadge.textContent = data.badge;
    storyTitle.textContent = data.title;
    storyBody.textContent = data.body;
    storyHighlights.innerHTML = data.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');

    storyModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function hideStoryModal() {
  storyModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (closeStoryModal) {
  closeStoryModal.addEventListener('click', hideStoryModal);
}
if (storyModal) {
  storyModal.addEventListener('click', (e) => {
    if (e.target === storyModal) hideStoryModal();
  });
}

// Lightbox Modal for Gallery
const lightboxModal = document.getElementById('lightboxModal');
const closeLightbox = document.getElementById('closeLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCaption = document.getElementById('lightboxCaption');

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.img;
    lightboxImg.alt = item.dataset.title;
    lightboxTitle.textContent = item.dataset.title;
    lightboxCaption.textContent = item.dataset.caption;

    lightboxModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function hideLightbox() {
  lightboxModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (closeLightbox) {
  closeLightbox.addEventListener('click', hideLightbox);
}
if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) hideLightbox();
  });
}

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideStoryModal();
    hideLightbox();
  }
});

// Floating Background Music Player (About You)
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicEq = document.getElementById('musicEq');
const musicStatus = document.getElementById('musicStatus');
const tentangKamiBtn = document.getElementById('tentangKamiBtn');

function playBgMusic() {
  if (!bgMusic) return;
  bgMusic
    .play()
    .then(() => {
      if (musicEq) musicEq.classList.add('is-playing');
      if (musicStatus) musicStatus.textContent = 'Sedang diputar';
    })
    .catch(() => {
      if (musicStatus) musicStatus.textContent = 'Tambahkan about-you.mp3';
    });
}

if (bgMusic && musicToggle) {
  bgMusic.volume = 0.55;

  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
      playBgMusic();
    } else {
      bgMusic.pause();
      if (musicEq) musicEq.classList.remove('is-playing');
      if (musicStatus) musicStatus.textContent = 'Dijeda';
    }
  });
}

if (tentangKamiBtn) {
  tentangKamiBtn.addEventListener('click', () => {
    playBgMusic();
  });
}
