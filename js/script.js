// ============================================================
//  Rizal Shrine — Global Script (Tailwind v3 version)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------------------------
  // 0. INJECT CURSOR + READING PROGRESS BAR
  // ----------------------------------------------------------
  // Custom cursor elements
  const dot  = document.createElement('div'); dot.id  = 'cursor-dot';
  const ring = document.createElement('div'); ring.id = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  (function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  // Hover state on interactive elements
  const hoverEls = 'a, button, .card, .gallery-item, .filter-tab, .stat-card, .timeline-content, .option-btn, [data-tooltip]';
  document.querySelectorAll(hoverEls).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));

  // Reading progress bar
  const progressBar = document.createElement('div');
  progressBar.id = 'reading-progress';
  document.body.prepend(progressBar);
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = total > 0 ? `${(scrolled / total) * 100}%` : '0%';
  }, { passive: true });

  // Auto-set active nav link based on current filename
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });


  document.body.classList.add('page-enter');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
      document.body.style.transition = 'opacity 0.6s ease-out';
    });
  });

  // ----------------------------------------------------------
  // 2. NAVBAR — scroll state & mobile menu
  // ----------------------------------------------------------
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navbar.classList.toggle('mobile-active');
    });
  }
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) navbar.classList.remove('mobile-active');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navbar.classList.remove('mobile-active'));
  });

  // ----------------------------------------------------------
  // 3. PAGE TRANSITIONS
  // ----------------------------------------------------------
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Only internal, non-hash, non-external links
    if (
      href &&
      !href.startsWith('http') &&
      !href.startsWith('#') &&
      !href.startsWith('mailto') &&
      !link.target
    ) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(() => { window.location.href = href; }, 280);
      });
    }
  });

  // ----------------------------------------------------------
  // 4. SCROLL REVEAL (Intersection Observer)
  // ----------------------------------------------------------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .stagger').forEach(el => revealObserver.observe(el));

  // Auto-apply reveal-up to sections/cards that don't have explicit reveal class
  document.querySelectorAll('.section, .card, .stat-card, .info-card').forEach(el => {
    if (!el.classList.contains('reveal') && !el.classList.contains('stagger')) {
      el.classList.add('reveal', 'reveal-up');
      revealObserver.observe(el);
    }
  });

  // ----------------------------------------------------------
  // 5. ANIMATED NUMBER COUNTERS
  // ----------------------------------------------------------
  const countUp = (el, target, duration = 1800) => {
    const start = performance.now();
    const isDecimal = String(target).includes('.');
    const update = (time) => {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + (el.dataset.suffix || '');
    };
    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = parseFloat(entry.target.dataset.countTo);
        countUp(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count-to]').forEach(el => {
    el.textContent = '0';
    counterObserver.observe(el);
  });

  // ----------------------------------------------------------
  // 6. HERO PARALLAX
  // ----------------------------------------------------------
  const parallaxHero = document.querySelector('[data-parallax]');
  if (parallaxHero) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      parallaxHero.style.backgroundPositionY = `calc(50% + ${scrollY * 0.4}px)`;
    }, { passive: true });
  }

  // ----------------------------------------------------------
  // 7. GLOBAL LIGHTBOX WITH PREV / NEXT
  // ----------------------------------------------------------
  if (!document.getElementById('lightbox')) {
    const lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.innerHTML = `
      <span class="lightbox-close">&times;</span>
      <button class="lightbox-nav lightbox-prev" aria-label="Previous">&#8592;</button>
      <div class="lightbox-content" style="display:flex;flex-direction:column;align-items:center;gap:1.25rem;max-width:90%;max-height:85vh;">
        <img id="lightbox-img" class="lightbox-img" src="" alt="Full Screen View">
        <p id="lightbox-caption" class="lightbox-caption"></p>
      </div>
      <button class="lightbox-nav lightbox-next" aria-label="Next">&#8594;</button>
    `;
    document.body.appendChild(lb);
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let allImages = []; // [{src, caption}]
  let currentIndex = 0;

  const buildImageList = () => {
    allImages = [];
    document.querySelectorAll('.gallery-item, .card, .image-wrapper').forEach(container => {
      const img = container.querySelector('img');
      if (!img || img.classList.contains('nav-logo')) return;
      const heading = container.querySelector('h3, h4, .gallery-overlay h4');
      const caption = heading ? heading.textContent.trim() : (img.alt || 'Heritage Detail');
      allImages.push({ src: img.src, caption, el: container });
    });
    // Also standalone images
    document.querySelectorAll('main img:not(.nav-logo)').forEach(img => {
      if (!img.closest('.gallery-item, .card, .image-wrapper')) {
        allImages.push({ src: img.src, caption: img.alt || 'Heritage Detail', el: img });
      }
    });
  };

  const openLightbox = (index) => {
    currentIndex = index;
    const item = allImages[index];
    lightboxImg.src = item.src;
    lightboxCaption.textContent = item.caption;
    lightbox.classList.add('active');
    document.body.classList.add('lightbox-open');
    updateNavVisibility();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.classList.remove('lightbox-open');
    setTimeout(() => { lightboxImg.src = ''; }, 350);
  };

  const navigate = (dir) => {
    currentIndex = (currentIndex + dir + allImages.length) % allImages.length;
    const item = allImages[currentIndex];
    // Animate out, swap, animate in
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.92)';
    setTimeout(() => {
      lightboxImg.src = item.src;
      lightboxCaption.textContent = item.caption;
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1) translateZ(0)';
    }, 220);
  };

  const updateNavVisibility = () => {
    const show = allImages.length > 1;
    prevBtn.style.display = show ? 'flex' : 'none';
    nextBtn.style.display = show ? 'flex' : 'none';
  };

  // Attach click to all image containers
  const setupClickableImages = () => {
    buildImageList();
    allImages.forEach((item, index) => {
      if (item.el.dataset.lightboxSet) return;
      item.el.dataset.lightboxSet = 'true';
      item.el.style.cursor = 'zoom-in';
      item.el.addEventListener('click', (e) => {
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;
        openLightbox(index);
      });
    });
  };

  setupClickableImages();

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(-1); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(1); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });

  // ----------------------------------------------------------
  // 8. GALLERY FILTER TABS
  // ----------------------------------------------------------
  const filterTabs = document.querySelectorAll('.filter-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;

        galleryItems.forEach((item, i) => {
          const match = filter === 'all' || item.dataset.category === filter;
          item.style.transition = `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s`;
          if (match) {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
            item.style.pointerEvents = 'auto';
            item.style.display = '';
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            item.style.pointerEvents = 'none';
            item.style.display = 'none';
          }
        });

        // Rebuild image list after filter
        setTimeout(() => buildImageList(), 500);
      });
    });
  }

  // ----------------------------------------------------------
  // 9. SHARE BUTTON (Facebook fallback)
  // ----------------------------------------------------------
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Rizal Shrine | Dapitan City',
        text: 'Explore the historical sanctuary where Dr. Jose Rizal lived in exile.',
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
        }
      } catch (err) { /* user cancelled */ }
    });
  }

});
