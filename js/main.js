/**
 * TrainingYA — Header & Hero Redesign
 * Main JavaScript Module
 */

(function () {
  'use strict';

  /* ==========================================================================
     DOM Elements
     ========================================================================== */
  const header = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const offcanvas = document.getElementById('mobile-menu');
  const offcanvasOverlay = document.getElementById('offcanvas-overlay');
  const offcanvasClose = document.getElementById('offcanvas-close');
  const coursesTrigger = document.getElementById('courses-trigger');
  const megaDropdown = document.querySelector('.mega-dropdown');
  const resourcesTrigger = document.getElementById('resources-trigger');
  const resourcesDropdown = document.querySelector('.resources-dropdown');

  /* ==========================================================================
     Sticky Header with Glassmorphism
     ========================================================================== */
  function initStickyHeader() {
    if (!header) return;

    const scrollThreshold = 50;
    let ticking = false;

    function updateHeader() {
      const scrolled = window.scrollY > scrollThreshold;
      header.classList.toggle('is-scrolled', scrolled);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });

    updateHeader();
  }

  /* ==========================================================================
     Mobile Offcanvas Menu
     ========================================================================== */
  function openOffcanvas() {
    offcanvas.classList.add('is-active');
    offcanvasOverlay.classList.add('is-active');
    hamburgerBtn.classList.add('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    offcanvas.setAttribute('aria-hidden', 'false');
    offcanvasOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }

  function closeOffcanvas() {
    offcanvas.classList.remove('is-active');
    offcanvasOverlay.classList.remove('is-active');
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    offcanvas.setAttribute('aria-hidden', 'true');
    offcanvasOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  }

  function initOffcanvas() {
    if (!hamburgerBtn || !offcanvas) return;

    hamburgerBtn.addEventListener('click', function () {
      if (offcanvas.classList.contains('is-active')) {
        closeOffcanvas();
      } else {
        openOffcanvas();
      }
    });

    offcanvasClose.addEventListener('click', closeOffcanvas);
    offcanvasOverlay.addEventListener('click', closeOffcanvas);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && offcanvas.classList.contains('is-active')) {
        closeOffcanvas();
        hamburgerBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 992 && offcanvas.classList.contains('is-active')) {
        closeOffcanvas();
      }
    });
  }

  /* ==========================================================================
     Mobile Accordion (All Courses & Resources)
     ========================================================================== */
  function initAccordion() {
    document.querySelectorAll('.offcanvas__accordion-trigger').forEach(function (trigger) {
      const panel = trigger.nextElementSibling;
      if (!panel) return;

      trigger.addEventListener('click', function () {
        const isOpen = panel.classList.contains('is-open');
        panel.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ==========================================================================
     Resources Dropdown (Hover + Click)
     ========================================================================== */
  function initResourcesDropdown() {
    if (!resourcesTrigger || !resourcesDropdown) return;

    const dropdownParent = resourcesTrigger.closest('.nav-item--resources');
    let closeTimeout;
    let isClickOpen = false;

    function openDropdown() {
      clearTimeout(closeTimeout);
      resourcesDropdown.classList.add('is-open');
      dropdownParent.classList.add('is-open');
      resourcesTrigger.setAttribute('aria-expanded', 'true');
    }

    function closeDropdown() {
      closeTimeout = setTimeout(function () {
        if (isClickOpen) return;
        resourcesDropdown.classList.remove('is-open');
        dropdownParent.classList.remove('is-open');
        resourcesTrigger.setAttribute('aria-expanded', 'false');
      }, 150);
    }

    function forceClose() {
      clearTimeout(closeTimeout);
      isClickOpen = false;
      resourcesDropdown.classList.remove('is-open');
      dropdownParent.classList.remove('is-open');
      resourcesTrigger.setAttribute('aria-expanded', 'false');
    }

    dropdownParent.addEventListener('mouseenter', function () {
      isClickOpen = false;
      openDropdown();
    });

    dropdownParent.addEventListener('mouseleave', function () {
      if (!isClickOpen) closeDropdown();
    });

    resourcesDropdown.addEventListener('mouseenter', function () {
      clearTimeout(closeTimeout);
    });

    resourcesDropdown.addEventListener('mouseleave', function () {
      if (!isClickOpen) closeDropdown();
    });

    resourcesTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      if (resourcesDropdown.classList.contains('is-open') && isClickOpen) {
        forceClose();
      } else {
        isClickOpen = true;
        openDropdown();
      }
    });

    document.addEventListener('click', function (e) {
      if (!dropdownParent.contains(e.target)) {
        forceClose();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && resourcesDropdown.classList.contains('is-open')) {
        forceClose();
        resourcesTrigger.focus();
      }
    });
  }

  /* ==========================================================================
     Mega Dropdown (Hover + Click)
     ========================================================================== */
  function initMegaDropdown() {
    if (!coursesTrigger || !megaDropdown) return;

    const dropdownParent = coursesTrigger.closest('.nav-item--dropdown');
    let closeTimeout;
    let isClickOpen = false;

    function openDropdown() {
      clearTimeout(closeTimeout);
      megaDropdown.classList.add('is-open');
      dropdownParent.classList.add('is-open');
      coursesTrigger.setAttribute('aria-expanded', 'true');
    }

    function closeDropdown() {
      closeTimeout = setTimeout(function () {
        if (isClickOpen) return;
        megaDropdown.classList.remove('is-open');
        dropdownParent.classList.remove('is-open');
        coursesTrigger.setAttribute('aria-expanded', 'false');
      }, 150);
    }

    function forceClose() {
      clearTimeout(closeTimeout);
      isClickOpen = false;
      megaDropdown.classList.remove('is-open');
      dropdownParent.classList.remove('is-open');
      coursesTrigger.setAttribute('aria-expanded', 'false');
    }

    dropdownParent.addEventListener('mouseenter', function () {
      isClickOpen = false;
      openDropdown();
    });

    dropdownParent.addEventListener('mouseleave', function () {
      if (!isClickOpen) closeDropdown();
    });

    megaDropdown.addEventListener('mouseenter', function () {
      clearTimeout(closeTimeout);
    });

    megaDropdown.addEventListener('mouseleave', function () {
      if (!isClickOpen) closeDropdown();
    });

    coursesTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      if (megaDropdown.classList.contains('is-open') && isClickOpen) {
        forceClose();
      } else {
        isClickOpen = true;
        openDropdown();
      }
    });

    document.addEventListener('click', function (e) {
      if (!dropdownParent.contains(e.target)) {
        forceClose();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && megaDropdown.classList.contains('is-open')) {
        forceClose();
        coursesTrigger.focus();
      }
    });
  }

  /* ==========================================================================
     Mobile Category Accordions
     ========================================================================== */
  function initMobileCategories() {
    document.querySelectorAll('.mobile-category__trigger').forEach(function (trigger) {
      const panel = trigger.nextElementSibling;

      trigger.addEventListener('click', function () {
        const isOpen = panel.classList.contains('is-open');
        panel.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ==========================================================================
     Premium Hero Text Slider
     ========================================================================== */
  function initPremiumHero() {
    var section = document.getElementById('premium-hero');
    if (!section) return;

    var textSlides = section.querySelectorAll('.premium-hero__slide');
    var visualSlides = section.querySelectorAll('.premium-hero__visual-slide');
    var current = 0;
    var autoplayTimer = null;
    var SLIDE_INTERVAL = 5000;
    var TRANSITION_MS = 800;
    var isPaused = false;
    var isTransitioning = false;

    function syncTextTrackHeight() {
      var track = section.querySelector('.premium-hero__text-track');
      if (!track) return;

      var maxHeight = 0;
      var trackWidth = track.offsetWidth;

      textSlides.forEach(function (slide) {
        var clone = slide.cloneNode(true);
        clone.style.cssText = [
          'position:absolute',
          'left:0',
          'top:0',
          'width:' + trackWidth + 'px',
          'visibility:hidden',
          'opacity:1',
          'pointer-events:none',
          'height:auto',
          'transform:none'
        ].join(';');
        clone.classList.add('is-active');
        clone.setAttribute('aria-hidden', 'true');

        clone.querySelectorAll('.premium-hero__heading, .premium-hero__description').forEach(function (el) {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });

        track.appendChild(clone);
        maxHeight = Math.max(maxHeight, clone.offsetHeight);
        track.removeChild(clone);
      });

      track.style.minHeight = maxHeight + 'px';
    }

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncTextTrackHeight, 150);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncTextTrackHeight);
    } else {
      syncTextTrackHeight();
    }

    function goToSlide(index) {
      if (index === current || index < 0 || index >= textSlides.length || isTransitioning) return;

      isTransitioning = true;
      stopAutoplay();

      textSlides[current].classList.remove('is-active');
      textSlides[current].setAttribute('aria-hidden', 'true');
      if (visualSlides[current]) {
        visualSlides[current].classList.remove('is-active');
      }

      current = index;

      textSlides[current].classList.add('is-active');
      textSlides[current].setAttribute('aria-hidden', 'false');
      if (visualSlides[current]) {
        visualSlides[current].classList.add('is-active');
      }

      syncTextTrackHeight();

      window.setTimeout(function () {
        isTransitioning = false;
        if (!isPaused) {
          startAutoplay();
        }
      }, TRANSITION_MS);
    }

    function nextSlide() {
      goToSlide((current + 1) % textSlides.length);
    }

    function prevSlide() {
      goToSlide((current - 1 + textSlides.length) % textSlides.length);
    }

    var prevBtn = section.querySelector('.premium-hero__slider-btn--prev');
    var nextBtn = section.querySelector('.premium-hero__slider-btn--next');

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prevSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextSlide();
      });
    }

    function startAutoplay() {
      stopAutoplay();
      if (isPaused) return;
      autoplayTimer = setInterval(nextSlide, SLIDE_INTERVAL);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    section.addEventListener('mouseenter', function () {
      isPaused = true;
      stopAutoplay();
    });

    section.addEventListener('mouseleave', function () {
      isPaused = false;
      startAutoplay();
    });

    section.addEventListener('focusin', function () {
      isPaused = true;
      stopAutoplay();
    });

    section.addEventListener('focusout', function (e) {
      if (!section.contains(e.relatedTarget)) {
        isPaused = false;
        startAutoplay();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopAutoplay();
      } else if (!isPaused) {
        startAutoplay();
      }
    });

    startAutoplay();

    /* Scroll reveal animation */
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            section.classList.add('is-visible');
            revealObserver.unobserve(section);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

      revealObserver.observe(section);

      if (section.getBoundingClientRect().top < window.innerHeight * 0.85) {
        section.classList.add('is-visible');
      }
    } else {
      section.classList.add('is-visible');
    }
  }

  /* ==========================================================================
     Ripple Effect on Buttons
     ========================================================================== */
  function initRipple() {
    document.querySelectorAll('.btn--ripple').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);

        ripple.style.cssText = [
          'position:absolute',
          'border-radius:50%',
          'background:rgba(255,255,255,0.4)',
          'width:' + size + 'px',
          'height:' + size + 'px',
          'left:' + (e.clientX - rect.left - size / 2) + 'px',
          'top:' + (e.clientY - rect.top - size / 2) + 'px',
          'transform:scale(0)',
          'animation:rippleAnim 0.6s ease-out',
          'pointer-events:none'
        ].join(';');

        btn.appendChild(ripple);
        ripple.addEventListener('animationend', function () {
          ripple.remove();
        });
      });
    });

    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = '@keyframes rippleAnim{to{transform:scale(4);opacity:0}}';
      document.head.appendChild(style);
    }
  }

  /* ==========================================================================
     Lazy Load Images (Intersection Observer)
     ========================================================================== */
  function initLazyLoad() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            observer.unobserve(img);
          }
        });
      }, { rootMargin: '200px' });

      lazyImages.forEach(function (img) {
        observer.observe(img);
      });
    }
  }

  /* ==========================================================================
     Industry-Ready Courses Showcase
     ========================================================================== */
  var COURSES_DATA = [
    {
      title: 'Data Science + Business Analytics Integrated Course With Machine Learning',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/data-scince-1.png',
      priceOnline: '70,000',
      priceClassroom: '90,000',
      exploreLink: 'https://www.trainingya.com/courses/data-science-and-machine-learning-course/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'R Analytics with Machine Learning (SQL, Excel Free)',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/r-analytics-1-1.png',
      priceOnline: '24,000',
      priceClassroom: '30,000',
      exploreLink: 'https://www.trainingya.com/courses/r-programming-course-for-data-science/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'SQL',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/sql-1.png',
      priceOnline: '10,000',
      priceClassroom: '15,000',
      exploreLink: 'https://www.trainingya.com/courses/sql-training-institute/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Alteryx',
      image: 'https://www.trainingya.com/wp-content/uploads/2025/08/Untitled_design__20_-removebg-preview.webp',
      priceOnline: '18,000',
      priceClassroom: '25,000',
      exploreLink: 'https://www.trainingya.com/courses/alteryx-training-institute/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Business Analytics with Tableau + Power BI + SQL + Excel',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/ba-1.png',
      priceOnline: '42,000',
      priceClassroom: '50,000',
      exploreLink: 'https://www.trainingya.com/courses/business-analytics/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Tableau - Basic to Advance Visualization with Certification (Excel Free)',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/tab-1.png',
      priceOnline: '18,000',
      priceClassroom: '25,000',
      exploreLink: 'https://www.trainingya.com/courses/data-visualization-course-with-tableau-training/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'QlikView',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/qulickview-1.png',
      priceOnline: '17,000',
      priceClassroom: '22,000',
      exploreLink: 'https://www.trainingya.com/courses/qlikview-training/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Big Data Hadoop',
      image: 'https://www.trainingya.com/wp-content/uploads/2025/08/Untitled_design__21_-removebg-preview-2-1-1.webp',
      priceOnline: '18,000',
      priceClassroom: '25,000',
      exploreLink: 'https://www.trainingya.com/courses/big-data-hadoop/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Python Analytics with Machine Learning',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/python.png',
      priceOnline: '25,000',
      priceClassroom: '35,000',
      exploreLink: 'https://www.trainingya.com/courses/python-with-machine-learning-course/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Power BI',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/power-bi-1.png',
      priceOnline: '18,000',
      priceClassroom: '25,000',
      exploreLink: 'https://www.trainingya.com/courses/power-bi-training/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: 'Advance Excel Training (Everything Else but VBA Coding)',
      image: 'https://www.trainingya.com/wp-content/uploads/2024/06/adv-excel-1.png',
      priceOnline: '6,000',
      priceClassroom: '10,000',
      exploreLink: 'https://www.trainingya.com/courses/advanced-excel-training-institute/',
      counselingLink: 'tel:+917303066379'
    },
    {
      title: '360 Data Science',
      image: 'https://www.trainingya.com/wp-content/uploads/2025/08/Untitled_design__23_-removebg-preview-1.webp',
      priceOnline: '1,00,000',
      priceClassroom: '1,30,000',
      exploreLink: 'https://www.trainingya.com/courses/360-data-science/',
      counselingLink: 'tel:+917303066379'
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildCourseCard(course) {
    var title = escapeHtml(course.title);
    var image = escapeHtml(course.image);
    var online = escapeHtml(course.priceOnline);
    var classroom = escapeHtml(course.priceClassroom);
    var explore = escapeHtml(course.exploreLink);
    var counsel = escapeHtml(course.counselingLink);

    return [
      '<article class="courses-card" role="listitem">',
      '  <div class="courses-card__media">',
      '    <img src="' + image + '" alt="' + title + '" width="280" height="140" loading="lazy" decoding="async">',
      '  </div>',
      '  <hr class="courses-card__divider" aria-hidden="true">',
      '  <h3 class="courses-card__title">' + title + '</h3>',
      '  <p class="courses-card__price">Online: ₹' + online + ' | Classroom: ₹' + classroom + '</p>',
      '  <div class="courses-card__actions">',
      '    <a class="courses-card__btn courses-card__btn--explore" href="' + explore + '">Explore Courses</a>',
      '    <a class="courses-card__btn courses-card__btn--counsel" href="' + counsel + '">Get Free Counseling</a>',
      '  </div>',
      '</article>'
    ].join('\n');
  }

  function initCoursesShowcase() {
    var track = document.getElementById('courses-track');
    var carousel = document.getElementById('courses-carousel');
    var viewport = document.getElementById('courses-viewport');
    var prevBtn = document.getElementById('courses-prev');
    var nextBtn = document.getElementById('courses-next');

    if (!track || !carousel || !COURSES_DATA.length) return;

    var cardsHtml = COURSES_DATA.map(buildCourseCard).join('\n');
    /* Duplicate set for seamless right→left loop */
    track.innerHTML = cardsHtml + cardsHtml;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var mobileQuery = window.matchMedia('(max-width: 767px)');
    var offset = 0;
    var halfWidth = 0;
    var stepSize = 314;
    var speed = 0;
    var paused = false;
    var resumeTimer = null;
    var rafId = null;
    var jsDriven = false;
    var LOOP_SECONDS = 65;

    function isMobile() {
      return mobileQuery.matches;
    }

    function measure() {
      var firstCard = track.querySelector('.courses-card');
      if (!firstCard) return;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap) || 24;
      stepSize = firstCard.offsetWidth + gap;
      halfWidth = track.scrollWidth / 2;
      /* ~65s per full half-loop (matches CSS fallback) */
      speed = halfWidth > 0 ? halfWidth / (LOOP_SECONDS * 60) : 0.35;
    }

    function applyTransform() {
      track.style.transform = 'translate3d(' + (-offset) + 'px, 0, 0)';
    }

    function wrapOffset() {
      if (halfWidth <= 0) return;
      while (offset >= halfWidth) offset -= halfWidth;
      while (offset < 0) offset += halfWidth;
    }

    function pauseTemporarily(ms) {
      paused = true;
      carousel.classList.add('is-paused');
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        resumeTimer = null;
        if (
          jsDriven &&
          !reduceMotion &&
          !carousel.matches(':hover') &&
          !carousel.contains(document.activeElement)
        ) {
          paused = false;
          carousel.classList.remove('is-paused');
        }
      }, ms || 2800);
    }

    function nudge(direction) {
      measure();
      offset += direction * stepSize;
      wrapOffset();
      applyTransform();
      pauseTemporarily(2800);
    }

    function tick() {
      if (jsDriven && !paused && !reduceMotion && halfWidth > 0) {
        offset += speed;
        wrapOffset();
        applyTransform();
      }
      rafId = window.requestAnimationFrame(tick);
    }

    function enableJsDriver() {
      if (reduceMotion) {
        jsDriven = false;
        carousel.classList.remove('courses-carousel--js');
        track.style.animation = '';
        track.style.transform = '';
        offset = 0;
        return;
      }
      jsDriven = true;
      carousel.classList.add('courses-carousel--js');
      track.style.animation = 'none';
      measure();
      applyTransform();
    }

    function onHoverEnter() {
      if (jsDriven) {
        paused = true;
        carousel.classList.add('is-paused');
      }
    }

    function onHoverLeave() {
      if (jsDriven && !resumeTimer) {
        paused = false;
        carousel.classList.remove('is-paused');
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        nudge(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nudge(1);
      });
    }

    carousel.addEventListener('mouseenter', onHoverEnter);
    carousel.addEventListener('mouseleave', onHoverLeave);
    carousel.addEventListener('focusin', onHoverEnter);
    carousel.addEventListener('focusout', function (e) {
      if (!carousel.contains(e.relatedTarget)) onHoverLeave();
    });

    /* Touch: pause while dragging, resume after release */
    var touchStartX = 0;
    var touchLastX = 0;
    var isTouching = false;

    viewport.addEventListener('touchstart', function (e) {
      if (!jsDriven || !e.touches.length) return;
      isTouching = true;
      paused = true;
      carousel.classList.add('is-paused');
      touchStartX = e.touches[0].clientX;
      touchLastX = touchStartX;
    }, { passive: true });

    viewport.addEventListener('touchmove', function (e) {
      if (!isTouching || !e.touches.length || halfWidth <= 0) return;
      var x = e.touches[0].clientX;
      var delta = touchLastX - x;
      touchLastX = x;
      offset += delta;
      wrapOffset();
      applyTransform();
    }, { passive: true });

    viewport.addEventListener('touchend', function () {
      if (!isTouching) return;
      isTouching = false;
      pauseTemporarily(2500);
    }, { passive: true });

    viewport.addEventListener('touchcancel', function () {
      isTouching = false;
      pauseTemporarily(2500);
    }, { passive: true });

    enableJsDriver();
    tick();

    window.addEventListener('resize', function () {
      var previousHalf = halfWidth || 1;
      var ratio = offset / previousHalf;
      enableJsDriver();
      measure();
      if (jsDriven) {
        offset = ratio * halfWidth;
        wrapOffset();
        applyTransform();
      }
    });

    if (typeof mobileQuery.addEventListener === 'function') {
      mobileQuery.addEventListener('change', enableJsDriver);
    } else if (typeof mobileQuery.addListener === 'function') {
      mobileQuery.addListener(enableJsDriver);
    }
  }

  var RECRUITERS_DATA = [
    {
      name: 'IQVIA',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/IQVIA-400x400.png'
    },
    {
      name: 'Insurance Reinsurance',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/INSURANCE-REINSURANCE-400x400.png'
    },
    {
      name: 'UHC',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/UHC-400x400.png'
    },
    {
      name: 'AGL',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/AGL-400x400.png'
    },
    {
      name: 'Zones',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/ZONES-400x400.png'
    },
    {
      name: 'American Express',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/AMERICAN-EXPRESS-400x400.png'
    },
    {
      name: 'Annalect',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/ANNALECT-400x400.png'
    },
    {
      name: 'Barclays',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/BARCLAYS-400x400.png'
    },
    {
      name: 'Health Glow',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/HEALTH-GLOW.png'
    },
    {
      name: 'Boeing',
      image: 'https://www.trainingya.com/wp-content/uploads/2026/04/BOEING.png'
    }
  ];

  function buildRecruiterLogo(recruiter, index, eagerCount) {
    var name = escapeHtml(recruiter.name);
    var image = escapeHtml(recruiter.image);
    var loading = index < eagerCount ? 'eager' : 'lazy';

    return [
      '<div class="recruiters__item">',
      '  <img src="' + image + '" alt="' + name + '" width="160" height="80" loading="' + loading + '" decoding="async">',
      '</div>'
    ].join('\n');
  }

  function initRecruitersCarousel() {
    var trackLtr = document.getElementById('recruiters-track-ltr');
    var trackRtl = document.getElementById('recruiters-track-rtl');
    if (!trackLtr || !trackRtl || !RECRUITERS_DATA.length) return;

    var setHtml = RECRUITERS_DATA.map(function (item, index) {
      return buildRecruiterLogo(item, index, 4);
    }).join('\n');

    /* Duplicate set for seamless infinite loop */
    trackLtr.innerHTML = setHtml + setHtml;
    trackRtl.innerHTML = setHtml + setHtml;
  }

  /* ==========================================================================
     Success Stories / Testimonials Carousel
     Customize: TESTIMONIALS_DATA, AUTOPLAY_MS, getVisibleCount()
     ========================================================================== */
  var TESTIMONIALS_DATA = [
    {
      name: 'Pramod Singh',
      photo: 'https://www.trainingya.com/wp-content/uploads/2025/05/Pramod-Singh-120x120.jpg',
      text: 'The Business Analytics course at TrainingYA (Earlier CTC) Data Science Training Institute provided me with knowledge of the industry demanded tools. Along with this, I get an opportunity to practice my skills through various assignments and case studies that are given to us in the workshops and classes. The trainers start the course with basic classes which gave us an introduction to the various tools. I have been very satisfied with my learning experience so far with TrainingYA.',
      rating: 5,
      source: 'Amazon'
    },
    {
      name: 'Yushant Karki',
      photo: 'https://www.trainingya.com/wp-content/uploads/2025/05/Yushant-Karki-120x120.jpg',
      text: 'The faculty members at TrainingYA are very supportive. I had joined their 360 Degree Data Science course as I was a fresher from a non-technical background who wanted an in-depth knowledge of the field of Data Science. They started all the concepts right from the basics which I was able to get a hold of easily. Their workshops made it even easier for me to understand all the concepts as I got hands on experience.',
      rating: 5,
      source: 'Google'
    },
    {
      name: 'Aman Rawat',
      photo: 'https://www.trainingya.com/wp-content/uploads/2025/05/Aman-Rawat-120x120.jpg',
      text: 'TrainingYA (Earlier CTC) helped me a lot to enhance my skillset. I learned different tools here and as I was a newbie in this field so they started from the very basic for better understanding. The best thing about TrainingYA is that they focus on market trend and practical knowledge so that one can easily get in the industry even if they are not from the technical background.',
      rating: 5,
      source: 'Flipkart'
    },
    {
      name: 'Tanya Hora',
      photo: 'https://www.trainingya.com/wp-content/uploads/2025/05/Tanya-Hora-120x120.jpg',
      text: 'I would very much like to recommend TrainingYA (Earlier CTC) Data Science institute to everyone looking for a transition. I joined this institute recently and have been very happy with the learning. They are very dedicated towards practical knowledge and focus on the same through case studies and assignments. Along with this they conduct mock interviews to prepare us for the placement interviews.',
      rating: 5,
      source: 'Google'
    },
    {
      name: 'Yatin Wasen',
      photo: 'https://www.trainingya.com/wp-content/uploads/2025/05/Yatin-wasen-120x120.jpg',
      text: 'I believe that TrainingYA (Earlier CTC) institute is the best training institute for Data Science. I joined their 360-degree Data Science Course as I did not belong to a technical background and still wanted an in depth knowledge of the Data Science field. TrainingYA provided me with relevant and practical knowledge through workshops, case studies and assignments. I got my first offer within 1.5 months of joining the course.',
      rating: 5,
      source: 'Google'
    },
    {
      name: 'Manisha Sardana',
      photo: 'https://www.trainingya.com/wp-content/uploads/2025/05/Manisha-Sardana-120x120.jpg',
      text: 'Hi I recently joined TrainingYA, the Data Science Institute because I was looking for a top-notch program that would teach me how to use data in a real-world setting. I\'m so glad I found the Institute at Gurugram. The faculties at this Institute are some of the best in the industry, and they\'ve been incredibly supportive. I will surely recommend this to all.',
      rating: 5,
      source: 'Google'
    }
  ];

  function buildStars(count) {
    var stars = '';
    var i;
    for (i = 0; i < count; i += 1) {
      stars += '★';
    }
    return stars;
  }

  function buildTestimonialCard(item, opts) {
    var name = escapeHtml(item.name);
    var photo = escapeHtml(item.photo);
    var text = escapeHtml(item.text);
    var source = escapeHtml(item.source);
    var rating = item.rating || 5;
    var cloneAttr = opts && opts.clone ? ' aria-hidden="true" data-clone="true"' : '';
    var slideIndex = opts && typeof opts.slideIndex === 'number' ? ' data-slide-index="' + opts.slideIndex + '"' : '';

    return [
      '<article class="stories__card" role="listitem"' + cloneAttr + slideIndex + '>',
      '  <div class="stories__avatar">',
      '    <img src="' + photo + '" alt="' + name + '" width="88" height="88" loading="lazy" decoding="async">',
      '  </div>',
      '  <h3 class="stories__name">' + name + '</h3>',
      '  <div class="stories__quote"><p>' + text + '</p></div>',
      '  <div class="stories__stars" aria-label="' + rating + ' out of 5 stars">' + buildStars(rating) + '</div>',
      '  <p class="stories__source">' + source + '</p>',
      '</article>'
    ].join('\n');
  }

  function initStoriesCarousel() {
    var carousel = document.getElementById('stories-carousel');
    var track = document.getElementById('stories-track');
    var viewport = document.getElementById('stories-viewport');
    var prevBtn = document.getElementById('stories-prev');
    var nextBtn = document.getElementById('stories-next');
    var dotsWrap = document.getElementById('stories-dots');

    if (!carousel || !track || !viewport || !TESTIMONIALS_DATA.length) return;

    var total = TESTIMONIALS_DATA.length;
    var loopable = total > 1;
    /* Absolute track index (includes leading clones). Starts at `total` = first real slide. */
    var absIndex = loopable ? total : 0;
    var step = 0;
    var currentX = 0;
    var autoplayTimer = null;
    var resumeTimer = null;
    var resizeTimer = null;
    var animSafetyTimer = null;
    var isAnimating = false;
    var isDragging = false;
    var isTouching = false;
    var activePointerId = null;
    var dragStartX = 0;
    var dragOriginX = 0;
    var lastDragX = 0;
    var lastDragTime = 0;
    var velocity = 0;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var AUTOPLAY_MS = 5000;

    function getVisibleCount() {
      var width = window.innerWidth;
      if (width < 768) return 1;
      if (width < 992) return 2;
      if (width < 1200) return 3;
      return 4;
    }

    function getLogicalIndex() {
      if (!loopable) return absIndex;
      var logical = absIndex - total;
      logical = ((logical % total) + total) % total;
      return logical;
    }

    function getMaxPage() {
      return Math.max(0, total - getVisibleCount());
    }

    function getDotCount() {
      /* One dot per testimonial so infinite card-steps stay in sync */
      return total;
    }

    function buildTrack() {
      var html = '';
      var i;
      if (loopable) {
        for (i = 0; i < total; i += 1) {
          html += buildTestimonialCard(TESTIMONIALS_DATA[i], { clone: true, slideIndex: i });
        }
      }
      for (i = 0; i < total; i += 1) {
        html += buildTestimonialCard(TESTIMONIALS_DATA[i], { slideIndex: i });
      }
      if (loopable) {
        for (i = 0; i < total; i += 1) {
          html += buildTestimonialCard(TESTIMONIALS_DATA[i], { clone: true, slideIndex: i });
        }
      }
      track.innerHTML = html;
    }

    function sizeCards() {
      var visible = getVisibleCount();
      var gap = parseFloat(window.getComputedStyle(track).gap) || 0;
      var vw = viewport.clientWidth;
      if (vw <= 0) return 0;
      var cardW = (vw - gap * Math.max(0, visible - 1)) / visible;
      var cards = track.querySelectorAll('.stories__card');
      var i;
      for (i = 0; i < cards.length; i += 1) {
        cards[i].style.flex = '0 0 ' + cardW + 'px';
        cards[i].style.width = cardW + 'px';
        cards[i].style.maxWidth = cardW + 'px';
        cards[i].style.minWidth = cardW + 'px';
      }
      step = cardW + gap;
      return step;
    }

    function setTransform(x, instant) {
      currentX = x;
      if (instant || reduceMotion) {
        track.classList.add('is-instant');
      }
      track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
      if (instant || reduceMotion) {
        void track.offsetHeight;
        track.classList.remove('is-instant');
      }
    }

    function updateDots() {
      if (!dotsWrap) return;
      var active = getLogicalIndex();
      var count = getDotCount();
      var existing = dotsWrap.querySelectorAll('.stories__dot');
      var i;

      if (existing.length === count) {
        for (i = 0; i < count; i += 1) {
          var isActive = i === active;
          existing[i].classList.toggle('is-active', isActive);
          existing[i].setAttribute('aria-selected', isActive ? 'true' : 'false');
          existing[i].setAttribute('tabindex', isActive ? '0' : '-1');
        }
        return;
      }

      var html = '';
      for (i = 0; i < count; i += 1) {
        html +=
          '<button type="button" class="stories__dot' +
          (i === active ? ' is-active' : '') +
          '" data-index="' +
          i +
          '" role="tab" aria-label="Go to testimonial ' +
          (i + 1) +
          '" aria-selected="' +
          (i === active ? 'true' : 'false') +
          '" tabindex="' +
          (i === active ? '0' : '-1') +
          '"></button>';
      }
      dotsWrap.innerHTML = html;
    }

    function normalizeLoop() {
      if (!loopable || !step) return false;
      /* Past end clones → jump to matching real slides */
      if (absIndex >= total * 2) {
        absIndex -= total;
        setTransform(-absIndex * step, true);
        return true;
      }
      /* Before start clones → jump to matching real slides */
      if (absIndex < total) {
        absIndex += total;
        setTransform(-absIndex * step, true);
        return true;
      }
      return false;
    }

    function goToAbs(nextAbs, instant) {
      if (!step) sizeCards();
      var targetX = -nextAbs * step;
      var samePos = Math.abs(targetX - currentX) < 0.5 && nextAbs === absIndex;
      absIndex = nextAbs;
      if (animSafetyTimer) {
        clearTimeout(animSafetyTimer);
        animSafetyTimer = null;
      }
      isAnimating = !instant && !reduceMotion && !samePos;
      setTransform(targetX, instant || samePos);
      updateDots();
      if (!isAnimating) {
        normalizeLoop();
      } else {
        animSafetyTimer = window.setTimeout(function () {
          animSafetyTimer = null;
          if (!isAnimating) return;
          isAnimating = false;
          normalizeLoop();
          updateDots();
        }, 650);
      }
    }

    function goToLogical(logical, instant) {
      logical = ((logical % total) + total) % total;
      var target = loopable ? total + logical : Math.min(logical, getMaxPage());
      goToAbs(target, instant);
    }

    function next() {
      if (isDragging || isAnimating) return;
      if (!loopable) {
        goToLogical(Math.min(getLogicalIndex() + 1, getMaxPage()), false);
        return;
      }
      goToAbs(absIndex + 1, false);
    }

    function prev() {
      if (isDragging || isAnimating) return;
      if (!loopable) {
        goToLogical(Math.max(getLogicalIndex() - 1, 0), false);
        return;
      }
      goToAbs(absIndex - 1, false);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (reduceMotion || !loopable || isDragging || isTouching) return;
      if (total <= getVisibleCount()) return;
      autoplayTimer = window.setInterval(function () {
        if (!isDragging && !isAnimating && !isTouching) next();
      }, AUTOPLAY_MS);
    }

    function pauseThenResume() {
      stopAutoplay();
      if (reduceMotion) return;
      resumeTimer = window.setTimeout(startAutoplay, AUTOPLAY_MS);
    }

    buildTrack();

    track.addEventListener('transitionend', function (e) {
      if (e.target !== track || e.propertyName !== 'transform') return;
      isAnimating = false;
      if (animSafetyTimer) {
        clearTimeout(animSafetyTimer);
        animSafetyTimer = null;
      }
      normalizeLoop();
      updateDots();
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prev();
        pauseThenResume();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        next();
        pauseThenResume();
      });
    }

    if (dotsWrap) {
      dotsWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.stories__dot');
        if (!btn || isAnimating) return;
        goToLogical(parseInt(btn.getAttribute('data-index'), 10) || 0, false);
        pauseThenResume();
      });
    }

    function onPointerDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (!step) sizeCards();
      isDragging = true;
      isAnimating = false;
      if (e.pointerType === 'touch') isTouching = true;
      activePointerId = e.pointerId;
      dragStartX = e.clientX;
      dragOriginX = currentX;
      lastDragX = e.clientX;
      lastDragTime = performance.now();
      velocity = 0;
      viewport.classList.add('is-dragging');
      track.classList.add('is-instant');
      stopAutoplay();
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (err) {}
    }

    function onPointerMove(e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      var now = performance.now();
      var dx = e.clientX - dragStartX;
      var nextX = dragOriginX + dx;
      var dt = now - lastDragTime;
      if (dt > 0) {
        velocity = ((e.clientX - lastDragX) / dt) * 16;
      }
      lastDragX = e.clientX;
      lastDragTime = now;
      currentX = nextX;
      track.style.transform = 'translate3d(' + nextX + 'px, 0, 0)';
    }

    function onPointerUp(e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      viewport.classList.remove('is-dragging');
      track.classList.remove('is-instant');

      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (err) {}

      if (!step) sizeCards();
      var projected = currentX + velocity * 10;
      var rawAbs = Math.round(-projected / step);

      if (Math.abs(velocity) > 0.75) {
        if (velocity < 0) rawAbs = Math.max(rawAbs, absIndex + 1);
        if (velocity > 0) rawAbs = Math.min(rawAbs, absIndex - 1);
      }

      if (!loopable) {
        var maxPage = getMaxPage();
        if (rawAbs < 0) rawAbs = 0;
        if (rawAbs > maxPage) rawAbs = maxPage;
      } else {
        /* Keep within clone range so normalize can settle */
        if (rawAbs < 0) rawAbs = 0;
        if (rawAbs > total * 3 - 1) rawAbs = total * 3 - 1;
      }

      goToAbs(rawAbs, false);
      if (e.pointerType === 'touch') {
        isTouching = false;
      }
      pauseThenResume();
    }

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);
    viewport.addEventListener('pointerleave', function () {
      if (!isDragging) isTouching = false;
    });

    viewport.addEventListener('dragstart', function (e) {
      e.preventDefault();
    });

    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', function () {
      if (!isDragging && !isTouching) startAutoplay();
    });
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', function (e) {
      if (!carousel.contains(e.relatedTarget) && !isDragging && !isTouching) startAutoplay();
    });

    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
        pauseThenResume();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
        pauseThenResume();
      }
    });

    if (!carousel.hasAttribute('tabindex')) {
      carousel.setAttribute('tabindex', '0');
      carousel.setAttribute('aria-roledescription', 'carousel');
    }

    function refresh(instant) {
      sizeCards();
      var logical = getLogicalIndex();
      if (!loopable) {
        logical = Math.min(logical, getMaxPage());
      }
      absIndex = loopable ? total + logical : logical;
      setTransform(-absIndex * step, true);
      updateDots();
      if (!instant) startAutoplay();
    }

    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        refresh(true);
        startAutoplay();
      }, 120);
    });

    refresh(true);
    startAutoplay();
  }

  /* ==========================================================================
     Real Voices — Instagram-style video testimonials
     Customize: VIDEO_TESTIMONIALS_DATA (src, poster, links), --voices-speed in CSS
     Tip: Self-host .mp4 files for muted autoplay control (Instagram embeds won't autoplay).
     ========================================================================== */
  var VIDEO_TESTIMONIALS_DATA = [
    {
      name: 'Ishika',
      placement: 'placed at Gartner',
      accountName: 'trainingya',
      profileUrl: 'https://www.instagram.com/trainingya/',
      postUrl: 'https://www.instagram.com/trainingya/',
      /* Replace with your self-hosted vertical .mp4 */
      videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://www.trainingya.com/wp-content/uploads/2025/05/Tanya-Hora-120x120.jpg'
    },
    {
      name: 'Yatin Wasen',
      placement: 'first offer in 1.5 months',
      accountName: 'trainingya',
      profileUrl: 'https://www.instagram.com/trainingya/',
      postUrl: 'https://www.instagram.com/trainingya/',
      videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://www.trainingya.com/wp-content/uploads/2025/05/Yatin-wasen-120x120.jpg'
    },
    {
      name: 'Aman Rawat',
      placement: 'career transition success',
      accountName: 'trainingya',
      profileUrl: 'https://www.instagram.com/trainingya/',
      postUrl: 'https://www.instagram.com/trainingya/',
      videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://www.trainingya.com/wp-content/uploads/2025/05/Aman-Rawat-120x120.jpg'
    },
    {
      name: 'Pramod Singh',
      placement: 'Business Analytics graduate',
      accountName: 'trainingya',
      profileUrl: 'https://www.instagram.com/trainingya/',
      postUrl: 'https://www.instagram.com/trainingya/',
      videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://www.trainingya.com/wp-content/uploads/2025/05/Pramod-Singh-120x120.jpg'
    },
    {
      name: 'Manisha Sardana',
      placement: 'Data Science journey',
      accountName: 'trainingya',
      profileUrl: 'https://www.instagram.com/trainingya/',
      postUrl: 'https://www.instagram.com/trainingya/',
      videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://www.trainingya.com/wp-content/uploads/2025/05/Manisha-Sardana-120x120.jpg'
    },
    {
      name: 'Yushant Karki',
      placement: '360° Data Science course',
      accountName: 'trainingya',
      profileUrl: 'https://www.instagram.com/trainingya/',
      postUrl: 'https://www.instagram.com/trainingya/',
      videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://www.trainingya.com/wp-content/uploads/2025/05/Yushant-Karki-120x120.jpg'
    }
  ];

  var VOICES_LOGO =
    'https://www.trainingya.com/wp-content/uploads/2025/06/logo.png';

  var ICON_MUTED =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M11 5L6 9H3v6h3l5 4V5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M16 9.5l4 5m0-5l-4 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>';

  var ICON_UNMUTED =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M11 5L6 9H3v6h3l5 4V5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M15.5 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>';

  function buildVoiceCard(item, cloneIndex) {
    var name = escapeHtml(item.name);
    var placement = escapeHtml(item.placement || '');
    var account = escapeHtml(item.accountName || 'trainingya');
    var profileUrl = escapeHtml(item.profileUrl || 'https://www.instagram.com/trainingya/');
    var postUrl = escapeHtml(item.postUrl || profileUrl);
    var videoSrc = escapeHtml(item.videoSrc || '');
    var poster = escapeHtml(item.poster || '');
    var ariaLabel = escapeHtml(
      name + (placement ? ' ' + item.placement : '') + ' - testimonial video'
    );
    var uid = 'voice-' + cloneIndex + '-' + name.toLowerCase().replace(/\s+/g, '-');

    return [
      '<article class="voices__card" role="listitem" data-voice-id="' + uid + '">',
      '  <div class="voices__card-header">',
      '    <div class="voices__avatar">',
      '      <img src="' + VOICES_LOGO + '" alt="TrainingYA" width="36" height="36" loading="lazy" decoding="async">',
      '    </div>',
      '    <div class="voices__meta">',
      '      <span class="voices__account">' + account + '</span>',
      '      <span class="voices__audio">Original audio</span>',
      '    </div>',
      '    <a class="voices__profile-btn" href="' + profileUrl + '" target="_blank" rel="noopener noreferrer">View profile</a>',
      '  </div>',
      '  <div class="voices__video-wrap">',
      '    <video',
      '      src="' + videoSrc + '"',
      '      poster="' + poster + '"',
      '      muted',
      '      loop',
      '      playsinline',
      '      preload="metadata"',
      '      aria-label="' + ariaLabel + '"',
      '    ></video>',
      '    <button type="button" class="voices__mute-btn" aria-label="Unmute video" data-muted="true">',
      ICON_MUTED,
      '    </button>',
      '  </div>',
      '  <a class="voices__more" href="' + postUrl + '" target="_blank" rel="noopener noreferrer">View more on Instagram</a>',
      '</article>'
    ].join('\n');
  }

  function initVoicesCarousel() {
    var carousel = document.getElementById('voices-carousel');
    var track = document.getElementById('voices-track');
    var viewport = document.getElementById('voices-viewport');
    var prevBtn = document.getElementById('voices-prev');
    var nextBtn = document.getElementById('voices-next');

    if (!carousel || !track || !VIDEO_TESTIMONIALS_DATA.length) return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Duplicate set for seamless infinite CSS marquee */
    var setHtml = VIDEO_TESTIMONIALS_DATA.map(function (item, i) {
      return buildVoiceCard(item, i);
    }).join('\n');

    var cloneHtml = VIDEO_TESTIMONIALS_DATA.map(function (item, i) {
      return buildVoiceCard(item, i + VIDEO_TESTIMONIALS_DATA.length);
    }).join('\n');

    track.innerHTML = setHtml + (reduceMotion ? '' : cloneHtml);

    var videos = track.querySelectorAll('video');
    var unmuteButtons = track.querySelectorAll('.voices__mute-btn');

    function setMuteUi(btn, muted) {
      btn.setAttribute('data-muted', muted ? 'true' : 'false');
      btn.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
      btn.innerHTML = muted ? ICON_MUTED : ICON_UNMUTED;
    }

    function muteAllExcept(exceptVideo) {
      videos.forEach(function (video) {
        if (video === exceptVideo) return;
        video.muted = true;
        var btn = video.parentElement && video.parentElement.querySelector('.voices__mute-btn');
        if (btn) setMuteUi(btn, true);
      });
    }

    unmuteButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var wrap = btn.closest('.voices__video-wrap');
        var video = wrap && wrap.querySelector('video');
        if (!video) return;

        var currentlyMuted = video.muted;
        if (currentlyMuted) {
          muteAllExcept(video);
          video.muted = false;
          setMuteUi(btn, false);
          var playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {});
          }
        } else {
          video.muted = true;
          setMuteUi(btn, true);
        }
      });
    });

    /* Play only when card is visible in viewport; pause when scrolled away */
    if ('IntersectionObserver' in window) {
      var videoObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var video = entry.target;
            var btn = video.parentElement && video.parentElement.querySelector('.voices__mute-btn');
            var userUnmuted = btn && btn.getAttribute('data-muted') === 'false';

            if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
              /* Keep muted for autoplay unless user explicitly unmuted this card */
              if (!userUnmuted) {
                video.muted = true;
                if (btn) setMuteUi(btn, true);
              }
              var playPromise = video.play();
              if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(function () {});
              }
            } else {
              video.pause();
              video.muted = true;
              if (btn) setMuteUi(btn, true);
            }
          });
        },
        {
          root: viewport || null,
          threshold: [0, 0.45, 0.75]
        }
      );

      videos.forEach(function (video) {
        videoObserver.observe(video);
      });
    } else {
      videos.forEach(function (video) {
        video.muted = true;
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {});
        }
      });
    }

    /* Manual nudge: briefly pause animation and jump by one card width */
    function nudge(direction) {
      if (reduceMotion) return;
      var card = track.querySelector('.voices__card');
      if (!card) return;
      var gap = parseFloat(window.getComputedStyle(track).gap) || 20;
      var step = card.getBoundingClientRect().width + gap;
      var style = window.getComputedStyle(track);
      var matrix = style.transform;
      var currentX = 0;

      if (matrix && matrix !== 'none') {
        var parts = matrix.match(/matrix.*\((.+)\)/);
        if (parts && parts[1]) {
          currentX = parseFloat(parts[1].split(',')[4]) || 0;
        }
      }

      carousel.classList.add('is-paused');
      track.style.animation = 'none';
      var nextX = currentX + direction * step;
      var half = track.scrollWidth / 2;
      if (half > 0) {
        while (nextX <= -half) nextX += half;
        while (nextX > 0) nextX -= half;
      }
      track.style.transform = 'translate3d(' + nextX + 'px, 0, 0)';

      window.setTimeout(function () {
        track.style.animation = '';
        track.style.transform = '';
        carousel.classList.remove('is-paused');
      }, 80);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        nudge(1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nudge(-1);
      });
    }

    /* Touch swipe support on mobile */
    if (viewport) {
      var touchStartX = 0;
      var touchDeltaX = 0;

      viewport.addEventListener(
        'touchstart',
        function (e) {
          if (!e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchDeltaX = 0;
          carousel.classList.add('is-paused');
        },
        { passive: true }
      );

      viewport.addEventListener(
        'touchmove',
        function (e) {
          if (!e.touches.length) return;
          touchDeltaX = e.touches[0].clientX - touchStartX;
        },
        { passive: true }
      );

      viewport.addEventListener(
        'touchend',
        function () {
          if (Math.abs(touchDeltaX) > 40) {
            if (touchDeltaX < 0) nudge(-1);
            else nudge(1);
          }
          carousel.classList.remove('is-paused');
          touchDeltaX = 0;
        },
        { passive: true }
      );
    }
  }

  /* ==========================================================================
     Shared accordion — any [data-tya-accordion] root
     ========================================================================== */
  function initTyaAccordions() {
    document.querySelectorAll('[data-tya-accordion]').forEach(function (root) {
      var items = Array.prototype.slice.call(
        root.querySelectorAll('[data-tya-acc-item], .why-choose__item')
      );
      if (!items.length) return;

      function setOpen(item, open) {
        var trigger = item.querySelector('[data-tya-acc-trigger], .why-choose__trigger');
        if (!trigger) return;
        item.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      items.forEach(function (item) {
        var trigger = item.querySelector('[data-tya-acc-trigger], .why-choose__trigger');
        if (!trigger || trigger.__tyaAccBound) return;
        trigger.__tyaAccBound = true;

        trigger.addEventListener('click', function () {
          var willOpen = !item.classList.contains('is-open');
          items.forEach(function (other) {
            if (other !== item) setOpen(other, false);
          });
          setOpen(item, willOpen);
        });
      });
    });
  }

  /* ==========================================================================
     Shared scroll-snap carousel — any [data-snap-carousel] root
     ========================================================================== */
  function initSnapCarousels() {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('[data-snap-carousel]').forEach(function (root) {
      if (root.__snapInit) return;
      root.__snapInit = true;

      var viewport = root.querySelector('[data-snap-viewport]');
      var prevBtn = root.querySelector('[data-snap-prev]');
      var nextBtn = root.querySelector('[data-snap-next]');
      var dotsWrap =
        root.parentElement && root.parentElement.querySelector('[data-snap-dots]')
          ? root.parentElement.querySelector('[data-snap-dots]')
          : root.querySelector('[data-snap-dots]');

      if (!viewport) return;

      var slides = Array.prototype.slice.call(
        viewport.querySelectorAll('[data-snap-slide], .learner-adv__slide, .our-blogs__slide')
      );
      if (!slides.length) return;

      var autoplayMs = parseInt(root.getAttribute('data-snap-autoplay') || '0', 10) || 0;
      var autoplayTimer = null;
      var isHovered = false;
      var dotClass = dotsWrap && dotsWrap.classList.contains('our-blogs__dots')
        ? 'our-blogs__dot'
        : 'learner-adv__dot';

      function getStep() {
        var styles = window.getComputedStyle(viewport);
        var gap = parseFloat(styles.columnGap || styles.gap) || 20;
        return slides[0].getBoundingClientRect().width + gap;
      }

      function getIndex() {
        var step = getStep();
        if (step <= 0) return 0;
        return Math.round(viewport.scrollLeft / step);
      }

      function updateDots(activeIndex) {
        if (!dotsWrap) return;
        var idx = typeof activeIndex === 'number' ? activeIndex : getIndex();
        var dots = dotsWrap.querySelectorAll('button');
        dots.forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === idx);
        });
      }

      function goTo(index) {
        var max = slides.length - 1;
        var next = ((index % slides.length) + slides.length) % slides.length;
        var step = getStep();
        var maxScroll = viewport.scrollWidth - viewport.clientWidth;
        var target = Math.min(next * step, maxScroll);
        viewport.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
        updateDots(Math.min(next, max));
      }

      function buildDots() {
        if (!dotsWrap) return;
        dotsWrap.innerHTML = '';
        slides.forEach(function (_slide, i) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = dotClass + (i === 0 ? ' is-active' : '');
          btn.setAttribute('aria-label', 'Go to slide ' + (i + 1));
          btn.setAttribute('role', 'tab');
          btn.addEventListener('click', function () {
            goTo(i);
            restartAutoplay();
          });
          dotsWrap.appendChild(btn);
        });
      }

      function next() {
        var idx = getIndex();
        var maxScroll = viewport.scrollWidth - viewport.clientWidth;
        if (viewport.scrollLeft >= maxScroll - 4) goTo(0);
        else goTo(idx + 1);
      }

      function prev() {
        var idx = getIndex();
        if (viewport.scrollLeft <= 4) {
          var step = getStep();
          var maxScroll = viewport.scrollWidth - viewport.clientWidth;
          goTo(Math.round(maxScroll / step));
        } else {
          goTo(idx - 1);
        }
      }

      function stopAutoplay() {
        if (autoplayTimer) {
          window.clearInterval(autoplayTimer);
          autoplayTimer = null;
        }
      }

      function startAutoplay() {
        if (!autoplayMs || reduceMotion || isHovered) return;
        stopAutoplay();
        autoplayTimer = window.setInterval(next, autoplayMs);
      }

      function restartAutoplay() {
        stopAutoplay();
        startAutoplay();
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          prev();
          restartAutoplay();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          next();
          restartAutoplay();
        });
      }

      viewport.addEventListener(
        'scroll',
        function () {
          window.requestAnimationFrame(function () {
            updateDots();
          });
        },
        { passive: true }
      );

      root.addEventListener('mouseenter', function () {
        isHovered = true;
        stopAutoplay();
      });

      root.addEventListener('mouseleave', function () {
        isHovered = false;
        startAutoplay();
      });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stopAutoplay();
        else startAutoplay();
      });

      window.addEventListener('resize', function () {
        updateDots();
      });

      buildDots();
      updateDots(0);
      startAutoplay();
    });
  }

  /* ==========================================================================
     Initialize All Modules
     ========================================================================== */
  function init() {
    initStickyHeader();
    initOffcanvas();
    initAccordion();
    initMegaDropdown();
    initResourcesDropdown();
    initMobileCategories();
    initPremiumHero();
    initCoursesShowcase();
    initRecruitersCarousel();
    initVoicesCarousel();
    initStoriesCarousel();
    initTyaAccordions();
    initSnapCarousels();
    initRipple();
    initLazyLoad();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
