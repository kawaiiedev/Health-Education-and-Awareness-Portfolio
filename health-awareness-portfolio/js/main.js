(function () {
  var root = document.documentElement;

  /* Floating back-to-top control */
  var backToTop = document.querySelector('.back-to-top');
  function syncBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 300);
  }
  window.addEventListener('scroll', syncBackToTop, { passive: true });
  syncBackToTop();

  /* Theme */
  try {
    if (localStorage.getItem('he-theme') === 'dark') root.classList.add('dark');
  } catch (error) {}

  var toggle = document.getElementById('theme-toggle');
  function syncToggle() {
    var dark = root.classList.contains('dark');
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  syncToggle();
  toggle.addEventListener('click', function () {
    var dark = root.classList.toggle('dark');
    try { localStorage.setItem('he-theme', dark ? 'dark' : 'light'); } catch (error) {}
    syncToggle();
  });

  /* Mobile menu */
  var menuButton = document.getElementById('menu-toggle');
  var menu = document.getElementById('nav-mobile');
  menuButton.addEventListener('click', function () {
    var open = menu.hasAttribute('hidden');
    if (open) { menu.removeAttribute('hidden'); } else { menu.setAttribute('hidden', ''); }
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      menu.setAttribute('hidden', '');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  /* Scroll reveals */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (element) { revealObserver.observe(element); });
  } else {
    reveals.forEach(function (element) { element.classList.add('is-visible'); });
  }

  /* Active section in the nav */
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  var sections = links.map(function (link) {
    return document.getElementById(link.getAttribute('data-nav-link'));
  }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('data-nav-link') === entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* Key learning tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-tab]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));
  function activateTab(id) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-tab') === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    panels.forEach(function (panel) {
      var active = panel.getAttribute('data-panel') === id;
      panel.hidden = !active;
      if (active) {
        panel.classList.remove('panel-in');
        void panel.offsetWidth;
        panel.classList.add('panel-in');
      }
    });
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { activateTab(tab.getAttribute('data-tab')); });
  });

  /* Lightbox */
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-group]'));
  var box = document.getElementById('lightbox');
  var boxImage = document.getElementById('lb-img');
  var boxPlaceholder = document.getElementById('lb-placeholder');
  var boxPlaceholderText = document.getElementById('lb-placeholder-text');
  var boxTitle = document.getElementById('lb-title');
  var boxCaption = document.getElementById('lb-caption');
  var group = [];
  var cursor = 0;

  function paint() {
    var item = group[cursor];
    var source = item.getAttribute('data-src');
    if (source) {
      boxImage.src = source;
      boxImage.alt = item.getAttribute('data-alt') || '';
      boxImage.hidden = false;
      boxPlaceholder.hidden = true;
    } else {
      boxImage.hidden = true;
      boxPlaceholder.hidden = false;
      boxPlaceholderText.textContent = 'Documentation photo ' + (cursor + 1) + ' of ' + group.length;
    }
    boxTitle.textContent = item.getAttribute('data-title') || '';
    boxCaption.textContent = item.getAttribute('data-caption') || '';
  }

  function openBox(item) {
    var name = item.getAttribute('data-group');
    group = triggers.filter(function (entry) { return entry.getAttribute('data-group') === name; });
    cursor = group.indexOf(item);
    paint();
    box.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeBox() {
    box.setAttribute('hidden', '');
    document.body.style.overflow = '';
    boxImage.removeAttribute('src');
  }

  function step(delta) {
    if (!group.length) return;
    cursor = (cursor + delta + group.length) % group.length;
    paint();
  }

  triggers.forEach(function (item) {
    item.addEventListener('click', function () { openBox(item); });
  });
  document.getElementById('lb-close').addEventListener('click', closeBox);
  document.getElementById('lb-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('lb-next').addEventListener('click', function () { step(1); });
  box.addEventListener('click', function (event) { if (event.target === box) closeBox(); });
  document.addEventListener('keydown', function (event) {
    if (box.hasAttribute('hidden')) return;
    if (event.key === 'Escape') closeBox();
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
})();
