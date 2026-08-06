// Anastasie Universe — общая логика для всех страниц.
// Каждый блок сам проверяет, есть ли нужные элементы на текущей странице.

let currentYantra = null;
let currentYantraGallery = [];
function openYantraGallery(idx) {
  GALLERIES.__yantraGallery = currentYantraGallery.map(src => ({ type: 'image', src }));
  openLightbox('__yantraGallery', idx);
}

function openYantraModal(id) {
  const d = yantrasData[id];
  if (!d) return;
  currentYantra = d;

  document.getElementById('ymTitle').textContent = d.name;
  document.getElementById('ymDesc').textContent = d.desc;
  document.getElementById('ymImg').src = d.img;
  document.getElementById('ymImg').style.display = 'block';
  document.getElementById('ymImgPh').style.display = 'none';

  currentYantraGallery = (d.gallery && d.gallery.length) ? d.gallery : [d.img];
  const ymStripEl = document.getElementById('ymGalleryStrip');
  if (ymStripEl) {
    ymStripEl.innerHTML = '';
    if (currentYantraGallery.length > 1) {
      ymStripEl.style.display = 'flex';
      currentYantraGallery.forEach((src, i) => {
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.alt = d.name + ' - фото ' + (i + 1);
        thumb.className = 'modal-gallery-thumb' + (i === 0 ? ' active' : '');
        thumb.onclick = () => openYantraGallery(i);
        ymStripEl.appendChild(thumb);
      });
    } else {
      ymStripEl.style.display = 'none';
    }
  }
  document.getElementById('price-digital').textContent = d.digital;
  document.getElementById('price-original').textContent = d.original;
  const origNote = document.getElementById('ym-original-note');
  if (origNote) origNote.textContent = d.originalNote;

  const digitalBtn = document.getElementById('ymDigitalBuyBtn');
  if (digitalBtn) digitalBtn.href = d.digitalUrl || 'https://t.me/anastasie_universe_bot';

  const sizesEl = document.querySelector('.ym-sizes');
  sizesEl.innerHTML = d.sizes.map((s, i) =>
    `<button class="ym-size-btn${i===0?' active':''}" onclick="setSize(this,'${s.code}')">
      <span class="ym-size-label">${s.label}</span>
      <span class="ym-size-dim">${s.dim}</span>
    </button>`
  ).join('');
  document.getElementById('price-print').textContent = d.sizes[0].price;
  const printBtn = document.getElementById('ymPrintBuyBtn');
  if (printBtn) printBtn.href = d.sizes[0].url || 'https://t.me/anastasie_universe_bot';

  document.querySelectorAll('.ym-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ym-tab')[0].classList.add('active');
  document.querySelectorAll('.ym-format-content').forEach(f => f.classList.remove('visible'));
  document.getElementById('fmt-digital').classList.add('visible');

  document.getElementById('ymOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function setFormat(fmt) {
  document.querySelectorAll('.ym-tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  document.querySelectorAll('.ym-format-content').forEach(f => f.classList.remove('visible'));
  document.getElementById('fmt-' + fmt).classList.add('visible');
}

function setSize(btn, code) {
  document.querySelectorAll('.ym-size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (currentYantra) {
    const s = currentYantra.sizes.find(x => x.code === code);
    if (s) {
      document.getElementById('price-print').textContent = s.price;
      const printBtn = document.getElementById('ymPrintBuyBtn');
      if (printBtn) printBtn.href = s.url || 'https://t.me/anastasie_universe_bot';
    }
  }
}

function closeYM(e) { if (e.target === document.getElementById('ymOverlay')) closeYMBtn(); }
function closeYMBtn() {
  const el = document.getElementById('ymOverlay');
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
}

// ===== МОДАЛКА КАРТИНЫ =====
function openModal(id) {
  const d = paintingsData[id];
  if (!d) return;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalSize').textContent = d.size;
  document.getElementById('modalLabel').textContent = d.label || 'Картина в наличии';
  const textEl = document.getElementById('modalText');
  textEl.innerHTML = '';
  d.text.split('\n\n').forEach(para => {
    const p = document.createElement('p');
    p.textContent = para.trim();
    textEl.appendChild(p);
  });
  const modalPriceEl = document.getElementById('modalPrice');
  modalPriceEl.textContent = d.price;
  modalPriceEl.style.display = d.price ? '' : 'none';
  const isSold = d.label === 'Продана';
  const isPrivate = d.label === 'Частная коллекция';
  const ctaBtn = document.getElementById('modalCtaBtn');
  const ctaNote = document.getElementById('modalCtaNote');
  if (ctaBtn) ctaBtn.textContent = (isSold || isPrivate) ? 'Написать о своём запросе' : 'Приобрести';
  if (ctaNote) {
    if (isPrivate) ctaNote.textContent = 'Эта картина не продаётся - она в частной коллекции. Я пишу картины под запрос - любовь, деньги, здоровье, защита, духовность. Если у вас похожий запрос, напишите мне.';
    else if (isSold) ctaNote.textContent = 'Эта картина уже нашла хозяина. Я пишу картины под запрос - любовь, деньги, здоровье, защита, духовность. Если у вас похожий запрос, напишите мне.';
    else ctaNote.textContent = 'Картина существует в единственном экземпляре.';
  }
  const img = document.getElementById('modalImg');
  img.src = d.img;
  img.alt = d.title;

  currentPaintingGallery = (d.gallery && d.gallery.length) ? d.gallery : [d.img];
  const stripEl = document.getElementById('modalGalleryStrip');
  if (stripEl) {
    stripEl.innerHTML = '';
    if (currentPaintingGallery.length > 1) {
      stripEl.style.display = 'flex';
      currentPaintingGallery.forEach((src, i) => {
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.alt = d.title + ' - фото ' + (i + 1);
        thumb.className = 'modal-gallery-thumb' + (i === 0 ? ' active' : '');
        thumb.onclick = () => openPaintingGallery(i);
        stripEl.appendChild(thumb);
      });
    } else {
      stripEl.style.display = 'none';
    }
  }

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
let currentPaintingGallery = [];
function openPaintingGallery(idx) {
  GALLERIES.__paintingGallery = currentPaintingGallery.map(src => ({ type: 'image', src }));
  openLightbox('__paintingGallery', idx);
}
function closeModal(e) { if (e.target === document.getElementById('modalOverlay')) closeModalBtn(); }
function closeModalBtn() {
  const el = document.getElementById('modalOverlay');
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
}

// ===== КВИЗ =====
const quizAnswers = [null, null, null];
let quizFormat = null;
// Какая картина резонирует с каждым архетипом — кросс-селл без отдельного квиза по картинам
const paintingMatch = { surya: 'sverxsoznanie', lakshmi: 'slianie', kubera: 'vodopad', ganesha: 'put', tara: 'obitel' };

function selectOption(step, yantra, btn) {
  const stepEl = document.getElementById('step' + step);
  stepEl.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  quizAnswers[step] = yantra;
  document.getElementById('dot' + step).classList.add('done');
  setTimeout(() => {
    stepEl.classList.remove('active');
    document.getElementById('step' + (step + 1)).classList.add('active');
    document.getElementById('dot' + (step + 1)).classList.add('active');
  }, 400);
}

function selectFormat(format, btn) {
  const stepEl = document.getElementById('step3');
  stepEl.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  quizFormat = format;
  document.getElementById('dot3').classList.add('done');
  setTimeout(showQuizResult, 400);
}

function showQuizResult() {
  const counts = {};
  quizAnswers.forEach(a => { if (a) counts[a] = (counts[a] || 0) + 1; });
  let winner = 'lakshmi';
  let max = 0;
  Object.entries(counts).forEach(([k, v]) => { if (v > max) { max = v; winner = k; } });

  const d = yantrasData[winner];
  if (!d) return;

  document.getElementById('resultName').textContent = d.name;
  document.getElementById('resultDesc').textContent = d.desc.replace(/\\n/g, ' ').substring(0, 180) + '...';

  const offers = document.getElementById('resultOffers');
  const privateBlock = document.getElementById('resultPrivateInvite');
  const note = document.getElementById('resultFormatNote');
  const originalBtn = document.getElementById('resultOriginalBtn');
  const productBtn = document.getElementById('resultProductBtn');

  if (quizFormat === 'private') {
    offers.style.display = 'none';
    privateBlock.style.display = 'block';
    document.getElementById('resultPrivateName').textContent = d.name;
    document.getElementById('resultPrivateBtn').href = 'contact.html';
    note.textContent = '';
  } else {
    offers.style.display = 'flex';
    privateBlock.style.display = 'none';

    document.getElementById('resultProductImg').src = d.img;
    document.getElementById('resultProductType').textContent = 'Янтра';
    document.getElementById('resultProductName').textContent = d.name;

    if (quizFormat === 'space') {
      document.getElementById('resultProductEnergy').textContent = 'Печать на холсте + гайд по активации';
      document.getElementById('resultProductPrice').textContent = d.sizes[0].price;
      productBtn.textContent = 'Заказать печать';
      productBtn.href = d.sizes[0].url || 'https://t.me/anastasie_universe_bot';
      originalBtn.style.display = 'inline-block';
      originalBtn.href = 'contact.html';
      note.textContent = 'Для кабинета и пространства, где принимаются решения, лучше работает печать или оригинал - выбирайте то, что откликается сильнее.';
    } else {
      document.getElementById('resultProductEnergy').textContent = 'Цифровая версия + гайд по активации';
      document.getElementById('resultProductPrice').textContent = d.digital;
      productBtn.textContent = 'Получить цифровую';
      productBtn.href = d.digitalUrl || 'https://t.me/anastasie_universe_bot';
      originalBtn.style.display = 'none';
      note.textContent = '';
    }

    const paintingKey = paintingMatch[winner];
    const p = paintingsData[paintingKey];
    const paintingBlock = document.getElementById('resultPaintingProduct');
    if (p && paintingBlock) {
      paintingBlock.style.display = '';
      document.getElementById('resultPaintingImg').src = p.img;
      document.getElementById('resultPaintingType').textContent = 'Картина';
      document.getElementById('resultPaintingName').textContent = p.title;
      document.getElementById('resultPaintingEnergy').textContent = 'Оригинал · единственный экземпляр';
      document.getElementById('resultPaintingPrice').textContent = p.price;
      const paintingBtn = document.getElementById('resultPaintingBtn');
      paintingBtn.textContent = 'Приобрести';
      paintingBtn.href = 'contact.html';
    } else if (paintingBlock) {
      paintingBlock.style.display = 'none';
    }
  }

  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.getElementById('quizResult').classList.add('show');
  document.getElementById('quizProgress').style.visibility = 'hidden';
}

function resetQuiz() {
  quizAnswers[0] = null; quizAnswers[1] = null; quizAnswers[2] = null;
  quizFormat = null;
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.quiz-dot').forEach((d, i) => { d.classList.remove('active', 'done'); if (i === 0) d.classList.add('active'); });
  document.getElementById('step0').classList.add('active');
  document.getElementById('quizResult').classList.remove('show');
  document.getElementById('quizProgress').style.visibility = 'visible';
  document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
}

// ===== ЗВЁЗДЫ В КВИЗЕ =====
(function() {
  const holder = document.getElementById('quizStars');
  if (!holder) return;
  const n = 45;
  let html = '';
  for (let i = 0; i < n; i++) {
    const size = (Math.random() * 3 + 1).toFixed(1);
    const top = (Math.random() * 100).toFixed(1);
    const left = (Math.random() * 100).toFixed(1);
    const dur = (Math.random() * 3 + 2.5).toFixed(1);
    const delay = (Math.random() * 5).toFixed(1);
    html += `<span class="quiz-star" style="width:${size}px;height:${size}px;top:${top}%;left:${left}%;--tdur:${dur}s;animation-delay:${delay}s;"></span>`;
  }
  holder.innerHTML = html;
})();

// ===== FAQ АККОРДЕОН =====
function toggleFaq(item) {
  const wasOpen = item.classList.contains('open');
  item.parentElement.querySelectorAll('.faq-item.open').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-answer').style.maxHeight = null;
  });
  if (!wasOpen) {
    item.classList.add('open');
    const answer = item.querySelector('.faq-answer');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal, .reveal-left');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== ГАЛЕРЕИ: авто-воспроизведение видео при попадании в кадр =====
const galleryVideoObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
  });
}, { threshold: 0.6 });
document.querySelectorAll('.gallery-item video, .wiy-video-tile video').forEach(v => galleryVideoObserver.observe(v));

// ===== ЛАЙТБОКС (клик - увеличить фото/видео) =====
function openLightboxSingle(src, alt) {
  if (!src) return;
  GALLERIES.__single = [{ type: 'image', src: src, alt: alt || '' }];
  openLightbox('__single', 0);
}
let lbName = null, lbIndex = 0;
function openLightbox(name, idx) {
  lbName = name; lbIndex = idx;
  renderLightboxMedia();
  document.getElementById('lightboxOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function renderLightboxMedia() {
  const items = GALLERIES[lbName];
  const item = items[lbIndex];
  const el = document.getElementById('lightboxMedia');
  el.innerHTML = item.type === 'video'
    ? `<video src="${item.src}" controls autoplay loop playsinline></video>`
    : `<img src="${item.src}" alt="">`;
}
function lightboxNav(dir) {
  const items = GALLERIES[lbName];
  lbIndex = (lbIndex + dir + items.length) % items.length;
  renderLightboxMedia();
}
function closeLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('lightboxMedia').innerHTML = '';
}
document.addEventListener('keydown', (e) => {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay || !overlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') lightboxNav(1);
  if (e.key === 'ArrowLeft') lightboxNav(-1);
});

// ===== ЗВЁЗДНЫЙ ФОН (canvas) =====
(function() {
  const canvas = document.getElementById('starCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, stars = [];
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  function initStars() {
    stars = [];
    for (let i = 0; i < 120; i++) {
      stars.push({ x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.2+0.3, a: Math.random(), da: (Math.random()-0.5)*0.006+0.002, speed: Math.random()*0.15+0.05 });
    }
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    stars.forEach(s => {
      s.a += s.da;
      if (s.a > 1 || s.a < 0) s.da *= -1;
      s.y += s.speed;
      if (s.y > H) { s.y = 0; s.x = Math.random()*W; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(196,71,43,${s.a * 0.7})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  resize(); initStars(); draw();
  window.addEventListener('resize', () => { resize(); initStars(); });
})();

// ===== NAV: состояние при скролле =====
// nav-transparent (белый текст поверх тёмного hero) выставляется только в разметке главной страницы.
// На остальных страницах меню всегда непрозрачное — .scrolled лишь слегка уменьшает отступы при скролле.
function updateNavOnScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const canBeTransparent = nav.dataset.transparent === 'true';
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
    if (canBeTransparent) nav.classList.remove('nav-transparent');
  } else {
    nav.classList.remove('scrolled');
    if (canBeTransparent) nav.classList.add('nav-transparent');
  }
}
window.addEventListener('scroll', updateNavOnScroll);
updateNavOnScroll();

// ===== МОБИЛЬНОЕ МЕНЮ =====
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const overlay = document.getElementById('mobileOverlay');
  const btn = document.getElementById('hamburgerBtn');
  if (!links) return;
  links.classList.toggle('open');
  if (overlay) overlay.classList.toggle('open');
  if (btn) btn.classList.toggle('open');
  document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
}
function closeMobileMenu() {
  const links = document.getElementById('navLinks');
  const overlay = document.getElementById('mobileOverlay');
  const btn = document.getElementById('hamburgerBtn');
  if (links) links.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
  if (btn) btn.classList.remove('open');
  document.body.style.overflow = '';
}

// Escape закрывает все модалки и меню
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeYMBtn();
    closeModalBtn();
    closeMobileMenu();
  }
});

// ===== КАСТОМНЫЙ КУРСОР =====
(function() {
  const cur = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!cur || !ring) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  let mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; ring.style.opacity = '1'; });
  document.querySelectorAll('a, button, .yantra-card, .painting-card, .quiz-option, .hub-mini-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
  function animCursor() {
    cur.style.left = (mx - 4) + 'px';
    cur.style.top  = (my - 4) + 'px';
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = (rx - 18) + 'px';
    ring.style.top  = (ry - 18) + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
})();
