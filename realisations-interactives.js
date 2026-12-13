// Consultation Data — dashboards interactifs bilingues et responsive
(function () {
  function fitInteractiveDashboards() {
    document.querySelectorAll('.interactive-dashboard-frame').forEach(function (frame) {
      var iframe = frame.querySelector('iframe');
      if (!iframe) return;
      var scale = frame.clientWidth / 1060;
      iframe.style.transform = 'scale(' + scale + ')';
    });
  }

  function detectLanguage() {
    var active = document.querySelector('.lang-btn.active[data-lang]');
    if (active) return active.getAttribute('data-lang') === 'en' ? 'en' : 'fr';

    var htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (htmlLang.indexOf('en') === 0) return 'en';

    try {
      var saved = localStorage.getItem('language') || localStorage.getItem('lang');
      if (saved === 'en') return 'en';
    } catch (e) {}

    return 'fr';
  }

  function setDashboardLanguage(lang) {
    lang = lang === 'en' ? 'en' : 'fr';

    document.querySelectorAll('.interactive-dashboard-frame iframe').forEach(function (iframe) {
      var nextSrc = iframe.getAttribute('data-src-' + lang);
      if (nextSrc && iframe.getAttribute('src') !== nextSrc) {
        iframe.setAttribute('src', nextSrc);
      }
    });

    document.querySelectorAll('.dashboard-fullscreen').forEach(function (link) {
      var nextHref = link.getAttribute('data-href-' + lang);
      if (nextHref) link.setAttribute('href', nextHref);
    });

    setTimeout(fitInteractiveDashboards, 80);
  }

  document.querySelectorAll('.lang-btn[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
      setDashboardLanguage(button.getAttribute('data-lang'));
    });
  });

  window.addEventListener('resize', fitInteractiveDashboards);
  window.addEventListener('load', function () {
    setDashboardLanguage(detectLanguage());
    fitInteractiveDashboards();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setDashboardLanguage(detectLanguage());
      fitInteractiveDashboards();
    });
  } else {
    setDashboardLanguage(detectLanguage());
    fitInteractiveDashboards();
  }
})();
