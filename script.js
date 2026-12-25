// Small, light page script: scroll reveal, current year, header border,
// mobile side menu, back-to-top button, live release data.
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // ---------- Scroll reveal ----------
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  // ---------- Header border on scroll ----------
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Mobile side menu ----------
  var toggle = document.getElementById('menu-toggle');
  var sideMenu = document.getElementById('side-menu');
  var backdrop = document.getElementById('side-menu-backdrop');
  var closeBtn = document.getElementById('side-menu-close');

  function openMenu() {
    if (!sideMenu) return;
    sideMenu.classList.add('is-open');
    sideMenu.setAttribute('aria-hidden', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!sideMenu) return;
    sideMenu.classList.remove('is-open');
    sideMenu.setAttribute('aria-hidden', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (toggle) toggle.addEventListener('click', openMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (sideMenu) {
    sideMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  // ---------- Back to top ----------
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    var toggleBackToTop = function () {
      backToTop.classList.toggle('is-visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  // ---------- Live release data ----------
  // Fetch the latest release from GitHub and update version, size, date and
  // download links. Falls back to the static values if the request fails.
  var RELEASES_URL = 'https://api.github.com/repos/maxlander2004/vesper-player/releases/latest';

  function formatBytes(bytes) {
    if (!bytes || isNaN(bytes)) return null;
    var mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + ' MB';
  }

  function formatDate(iso) {
    if (!iso) return null;
    var d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return d.getUTCDate() + ' ' + months[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }

  function updateLive(data) {
    if (!data) return;
    var tag = data.tag_name || '';
    if (tag) {
      document.querySelectorAll('[data-live="version"]').forEach(function (el) {
        el.textContent = tag;
      });
    }
    var asset = null;
    if (Array.isArray(data.assets)) {
      for (var i = 0; i < data.assets.length; i++) {
        if (data.assets[i].name === 'app-release.apk') {
          asset = data.assets[i];
          break;
        }
      }
    }
    if (asset) {
      var sizeText = formatBytes(asset.size);
      if (sizeText) {
        document.querySelectorAll('[data-live="size"]').forEach(function (el) {
          el.textContent = sizeText;
        });
      }
      if (asset.browser_download_url) {
        document.querySelectorAll('[data-live="download"]').forEach(function (el) {
          el.setAttribute('href', asset.browser_download_url);
        });
      }
    }
    var dateText = formatDate(data.published_at);
    if (dateText) {
      document.querySelectorAll('[data-live="date"]').forEach(function (el) {
        el.textContent = dateText;
      });
    }
  }

  // Only fetch if the browser supports fetch and we are online.
  if (typeof fetch === 'function') {
    fetch(RELEASES_URL, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status ' + res.status);
        return res.json();
      })
      .then(updateLive)
      .catch(function () {
        // Keep static fallback values.
      });
  }
})();
