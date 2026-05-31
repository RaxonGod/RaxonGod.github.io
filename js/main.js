/* ═══════════════════════════════════════════════════
   BEM Fakultas Vokasi — Universitas Airlangga
   main.js  |  Professional Edition
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── PRELOADER ────────────────────────────────────── */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const fill      = document.getElementById('preFill');
  const percent   = document.getElementById('prePercent');
  const runner    = document.getElementById('preLogoRunner');
  const barWrap   = document.getElementById('preBar');

  if (!preloader || !fill || !percent || !runner || !barWrap) return;

  let current = 0;
  const interval  = 20;   // update tiap 20ms
  const duration  = 1800; // total durasi ms
  const steps     = duration / interval;
  const increment = 100 / steps;

  const timer = setInterval(() => {
    current += increment + (Math.random() * 0.6);
    if (current >= 100) current = 100;

    const pct = Math.floor(current);

    // Update bar fill
    fill.style.width = pct + '%';

    // Update persentase teks
    percent.textContent = pct + '%';

    // Update posisi logo runner —
    // barWrap.offsetWidth = lebar bar dalam px
    // posisi logo = (pct/100) * lebarBar, dikurangi setengah lebar logo (22px)
    const barWidth  = barWrap.offsetWidth;
    const logoLeft  = (pct / 100) * barWidth;
    runner.style.left = logoLeft + 'px';

    if (current >= 100) {
      clearInterval(timer);
      // Glow lebih terang saat sampai 100%
      runner.style.boxShadow = '0 0 28px rgba(201,149,42,1), 0 0 8px rgba(201,149,42,0.6)';
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 500);
    }
  }, interval);
});

/* ── CUSTOM CURSOR ────────────────────────────────── */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  (function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  })();
})();

/* ── NAVBAR — scroll & highlight & hamburger ──────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  const navLinks  = document.querySelectorAll('.nav-link');

  // Scrolled state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveLink();
  }, { passive: true });

  // Hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close menu when link clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Active link highlighting by scroll position
  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
})();

/* ── STAT COUNTER (hero) ──────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-n[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      const dur    = 1800;
      const step   = 16;
      const inc    = target / (dur / step);
      let   cur    = 0;

      const timer = setInterval(() => {
        cur += inc;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = target >= 1000
          ? Math.floor(cur).toLocaleString('id-ID')
          : Math.floor(cur);
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ── SCROLL REVEAL ────────────────────────────────── */
(function initScrollReveal() {
  const els = document.querySelectorAll(
    '.program-card, .k-card, .berita-card, .value-item, .kontak-item, .tentang-visual, .tentang-body'
  );

  els.forEach(el => el.classList.add('scroll-reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ── KABINET — build cards & accordion ───────────── */
(function initKabinet() {

  // ── Build setiap k-card dari data attributes ──
  document.querySelectorAll('.k-card').forEach(card => {
    const name   = card.dataset.name   || '—';
    const role   = card.dataset.role   || '—';
    const bidang = card.dataset.bidang || '';
    const prodi  = card.dataset.prodi  || '';
    const photos = (card.dataset.photos || '').split(',').map(p => p.trim()).filter(Boolean);

    // Photo area
    const photoDiv = document.createElement('div');
    photoDiv.className = 'kc-photo';

    // Badge bidang
    const badge = document.createElement('div');
    badge.className = 'kc-dept-badge';
    const labels = {
      pimpinan: 'Pimpinan',
      kemahasiswaan: 'Kemahasiswaan',
      eksternal: 'Eksternal',
      pergerakan: 'Pergerakan'
    };
    badge.textContent = labels[bidang] || bidang;
    photoDiv.appendChild(badge);

    if (photos.length > 0) {
      const img = document.createElement('img');
      img.src = 'img/kabinet/' + photos[0];
      img.alt = name; img.loading = 'lazy';
      photoDiv.appendChild(img);

      const prevBtn = document.createElement('button');
      prevBtn.className = 'kc-arrow kc-arrow--prev';
      prevBtn.innerHTML = '&#8249;';
      const nextBtn = document.createElement('button');
      nextBtn.className = 'kc-arrow kc-arrow--next';
      nextBtn.innerHTML = '&#8250;';
      photoDiv.appendChild(prevBtn);
      photoDiv.appendChild(nextBtn);

      const dotsDiv = document.createElement('div');
      dotsDiv.className = 'kc-dots';
      let current = 0;

      if (photos.length > 1) {
        photos.forEach((_, i) => {
          const dot = document.createElement('button');
          dot.className = 'kc-dot' + (i === 0 ? ' active' : '');
          dot.addEventListener('click', () => goTo(i));
          dotsDiv.appendChild(dot);
        });
        photoDiv.appendChild(dotsDiv);
      } else {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
      }

      function goTo(idx) {
        current = (idx + photos.length) % photos.length;
        img.style.opacity = '0';
        setTimeout(() => { img.src = 'img/kabinet/' + photos[current]; img.style.opacity = '1'; }, 150);
        dotsDiv.querySelectorAll('.kc-dot').forEach((d, i) => d.classList.toggle('active', i === current));
      }
      prevBtn.addEventListener('click', e => { e.stopPropagation(); goTo(current - 1); });
      nextBtn.addEventListener('click', e => { e.stopPropagation(); goTo(current + 1); });

      let touchStartX = 0;
      photoDiv.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
      photoDiv.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
      });

    } else {
      const ph = document.createElement('div');
      ph.className = 'kc-placeholder';
      ph.innerHTML = '<div class="kc-placeholder-icon"><i class="fa-solid fa-user"></i></div><div class="kc-placeholder-text">Foto belum<br>tersedia</div>';
      photoDiv.appendChild(ph);
    }

    const infoDiv = document.createElement('div');
    infoDiv.className = 'kc-info';
    infoDiv.innerHTML = '<div class="kc-name">' + name + '</div><div class="kc-role">' + role + '</div><div class="kc-prodi">' + prodi + '</div>';

    card.appendChild(photoDiv);
    card.appendChild(infoDiv);
  });

  // ── Accordion bidang (level 1) ──
  const tabs = document.querySelectorAll('.bidang-tab');
  tabs.forEach(tab => {
    const header = tab.querySelector('.bt-header');
    header.addEventListener('click', () => {
      const isActive = tab.classList.contains('active');
      tabs.forEach(t => t.classList.remove('active'));
      if (!isActive) tab.classList.add('active');
    });
  });

  // ── Accordion kementerian/biro (level 2 — nested) ──
  document.querySelectorAll('.kemen-item').forEach(item => {
    const header = item.querySelector('.kemen-header');
    header.addEventListener('click', e => {
      e.stopPropagation(); // jangan trigger bidang-tab
      const isActive = item.classList.contains('active');
      // Tutup semua kemen-item dalam bidang yang sama
      const parent = item.closest('.kemen-list');
      parent.querySelectorAll('.kemen-item').forEach(i => i.classList.remove('active'));
      // Toggle yang diklik
      if (!isActive) item.classList.add('active');
    });
  });

})();

/* ── KONTAK FORM — Formspree ──────────────────────── */
(function initForm() {
  const form   = document.getElementById('kontakForm');
  const status = document.getElementById('formStatus');
  const btn    = document.getElementById('submitBtn');
  if (!form || !btn) return;

  // ⚠️ GANTI kode di bawah dengan kode Formspree kamu
  // Buka formspree.io → copy kode dari URL form kamu
  // Contoh URL: formspree.io/f/mwvzzgaa → salin 'mwvzzgaa'
  const FORMSPREE_ID = 'mwvzzgaa';

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const nama  = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();
    if (!nama || !email || !pesan) return;

    // Loading state
    const origHTML = btn.innerHTML;
    btn.innerHTML  = '<span>Mengirim...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled   = true;
    if (status) status.style.display = 'none';

    try {
      const res = await fetch('https://formspree.io/f/' + FORMSPREE_ID, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });

      if (res.ok) {
        btn.innerHTML        = '<span>Terkirim!</span> <i class="fa-solid fa-check"></i>';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
        if (status) {
          status.style.display    = 'block';
          status.style.background = 'rgba(22,163,74,0.15)';
          status.style.color      = '#4ade80';
          status.style.border     = '1px solid rgba(22,163,74,0.3)';
          status.textContent      = 'Aspirasi kamu berhasil terkirim! Kami akan segera merespons.';
        }
        form.reset();
        setTimeout(() => {
          btn.innerHTML        = origHTML;
          btn.style.background = '';
          btn.disabled         = false;
          if (status) status.style.display = 'none';
        }, 5000);
      } else {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.errors?.[0]?.message || 'Server error');
      }

    } catch (err) {
      btn.innerHTML        = origHTML;
      btn.style.background = '';
      btn.disabled         = false;
      if (status) {
        status.style.display    = 'block';
        status.style.background = 'rgba(239,68,68,0.15)';
        status.style.color      = '#f87171';
        status.style.border     = '1px solid rgba(239,68,68,0.3)';
        status.textContent      = 'Gagal mengirim. Coba lagi atau hubungi kami via Instagram.';
      }
    }
  });
})();

/* ── SMOOTH SCROLL for anchor links ──────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});
