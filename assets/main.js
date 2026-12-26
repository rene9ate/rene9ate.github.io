(function () {
  var THEME_KEY = 'rene-notes-theme';

  function applyTheme(name) {
    var allowed = ['warm', 'terracotta', 'swiss', 'night'];
    if (allowed.indexOf(name) === -1) name = 'warm';
    document.documentElement.setAttribute('data-theme', name);
    var btns = document.querySelectorAll('[data-theme-btn]');
    btns.forEach(function (b) {
      var on = b.getAttribute('data-theme-btn') === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem(THEME_KEY, name); } catch (e) {}
  }

  // Restore saved theme early
  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved) applyTheme(saved);
  } catch (e) {}

  document.addEventListener('DOMContentLoaded', function () {
    var themeBtns = document.querySelectorAll('[data-theme-btn]');
    themeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        applyTheme(b.getAttribute('data-theme-btn'));
      });
    });
    applyTheme(document.documentElement.getAttribute('data-theme') || 'warm');

    // Highlight active nav item by pathname
    var path = window.location.pathname;
    var navLinks = document.querySelectorAll('.site-nav a');
    navLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var file = href.split('/').pop();
      if (path.endsWith(href) || (file === 'index.html' && (path === '/' || path.endsWith('/')))) {
        a.classList.add('active');
      } else if (path.indexOf('/posts/') !== -1 && file === 'blog.html') {
        a.classList.add('active');
      }
    });

    // Sticky TOC scroll-spy + reading progress bar
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-list a'));
    var headings = Array.prototype.slice.call(document.querySelectorAll('.article-body h2[id], .article-body h3[id]'));
    var progressBar = document.querySelector('.progress-bar');

    function onScroll() {
      if (progressBar) {
        var doc = document.documentElement;
        var total = doc.scrollHeight - window.innerHeight;
        var pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
        progressBar.style.width = pct + '%';
      }
      if (tocLinks.length && headings.length) {
        var currentId = headings[0].id;
        for (var i = 0; i < headings.length; i++) {
          if (headings[i].getBoundingClientRect().top <= 120) {
            currentId = headings[i].id;
          }
        }
        tocLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + currentId;
          link.classList.toggle('active', active);
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });
})();
