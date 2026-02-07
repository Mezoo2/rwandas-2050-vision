(function () {
  'use strict';

  // ----- Hero animate-in on load -----
  function initHeroAnimations() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const elements = hero.querySelectorAll('.animate-in');
    elements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ----- Button press animation (ripple + scale) -----
  function createRipple(e) {
    var btn = e.currentTarget;
    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.style.cssText =
      'position:absolute;left:' +
      x +
      'px;top:' +
      y +
      'px;width:0;height:0;border-radius:50%;background:rgba(255,255,255,0.4);transform:translate(-50%,-50%);pointer-events:none;animation:ripple 0.6s ease-out forwards;';
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(function () {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 600);
  }

  // Inject ripple keyframes once
  var style = document.createElement('style');
  style.textContent =
    '.btn-ripple{position:absolute;pointer-events:none;left:0;top:0;}@keyframes ripple{from{width:0;height:0;opacity:1;}to{width:300px;height:300px;margin-left:-150px;margin-top:-150px;opacity:0;}}';
  document.head.appendChild(style);

  function initButtonAnimations() {
    var buttons = document.querySelectorAll('.btn, .tab-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        createRipple(e);
      });
    });
  }

  // ----- Scroll-triggered visibility -----
  function initScrollAnimations() {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ----- Tabs -----
  function initTabs() {
    var tabBtns = document.querySelectorAll('.tab-btn');
    var panels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tabId = btn.getAttribute('data-tab');
        if (!tabId) return;

        tabBtns.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        panels.forEach(function (panel) {
          var id = panel.getAttribute('id');
          if (id === 'tab-' + tabId) {
            panel.classList.add('active');
          } else {
            panel.classList.remove('active');
          }
        });
      });
    });
  }

  // ----- Header hide on scroll down, show on scroll up -----
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      function () {
        var y = window.scrollY;
        if (y > lastY && y > 120) {
          header.classList.add('hidden');
        } else {
          header.classList.remove('hidden');
        }
        lastY = y;
      },
      { passive: true }
    );
  }

  // ----- Smooth scroll for anchor links -----
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === '#') return;
      a.addEventListener('click', function (e) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ----- Mobile nav toggle -----
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.classList.toggle('open');
    });
  }

  // ----- Run on DOM ready -----
  function init() {
    initHeroAnimations();
    initButtonAnimations();
    initScrollAnimations();
    initTabs();
    initHeaderScroll();
    initSmoothScroll();
    initMobileNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
