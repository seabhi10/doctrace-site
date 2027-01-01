(function () {
  var header = document.querySelector('.site-header');
  var button = document.querySelector('.menu-button');
  var mobile = document.getElementById('mobile-nav');
  if (!header || !button || !mobile) return;

  function setOpen(open) {
    header.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.textContent = open ? 'Close' : 'Menu';
    mobile.hidden = !open;
  }

  setOpen(false);
  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
})();
(function () {
  var header = document.querySelector('.site-header');
  var button = document.querySelector('.menu-button');
  var mobile = document.getElementById('mobile-nav');
  document.addEventListener('keydown', function (event) {
    if (!header || !button || !mobile) return;
    if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
    if (button.getAttribute('aria-expanded') !== 'true') return;
    if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]')) return;
    if (!window.matchMedia('(max-width: 760px)').matches) return;
    event.preventDefault();
    header.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.textContent = 'Menu';
    mobile.hidden = true;
    button.focus();
  });
  var skip = document.querySelector('a.skip');
  if (skip) skip.addEventListener('click', function (event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var main = document.getElementById('main');
    if (!main) return;
    event.preventDefault();
    main.focus({ preventScroll: true });
    var headerEl = document.querySelector('.site-header');
    var top = headerEl ? headerEl.getBoundingClientRect().bottom : 0;
    if (main.getBoundingClientRect().top < top) {
      main.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  });
})();
(function () {
  try {
    var allowed = {};
    var routes = ["/guides","/guides/what-doctrace-checks","/guides/how-to-read-a-result","/guides/payslip-warning-signs","/guides/bank-statement-warning-signs","/guides/rental-application-checks","/guides/spreadsheet-warning-signs","/guides/student-document-checks","/guides/screenshots-and-resaved-copies","/guides/sample-notes","/guides/glossary"];
    for (var i = 0; i < routes.length; i += 1) allowed[routes[i]] = true;
    var path = '';
    var canonical = document.querySelector('link[rel="canonical"]');
    var href = canonical && canonical.getAttribute('href');
    if (href) {
      try { path = new URL(href, window.location.href).pathname; } catch (ignore) { path = ''; }
    }
    if (!path) path = window.location.pathname;
    path = path.replace(/\/+$/, '') || '/';
    if (!allowed[path]) return;
    var url = "https://jslpgpqhejdvkznfvotj.supabase.co".replace(/\/$/, '');
    var key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpzbHBncHFoZWpkdmt6bmZ2b3RqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3ODk3NjUsImV4cCI6MjExMjM2NTc2NX0.X2hvdyH-wyF1H02aRysq6FCwa6YLqXBW0QZvaA1le2s";
    if (!url || !key) return;
    var utm = null;
    var raw = new URLSearchParams(window.location.search).get('utm_source');
    if (raw && /^[A-Za-z0-9._~-]{1,64}$/.test(raw)) utm = raw;
    fetch(url + '/rest/v1/analytics_events', {
      method: 'POST',
      credentials: 'omit',
      headers: {
        apikey: key,
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        event_name: 'page_view',
        route: path,
        summary_category: null,
        utm_source: utm
      })
    }).catch(function () {});
  } catch (ignore) {}
})();
