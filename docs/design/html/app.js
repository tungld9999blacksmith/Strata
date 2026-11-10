// Strata UI prototype: icon sprite, app shell by role, status chip icons and theme switch.
// Load as the first element of <body> (not deferred) so the sprite exists before the page renders.
(function () {
  // Icons: 24px grid, 1.5px stroke, currentColor (guidelines 5.1). Same paths as the Figma library.
  var ICONS = {
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    circle: '<circle cx="12" cy="12" r="9"/>',
    'half-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    stone: '<path d="M7 7.5 11.5 4l6.5 2 3 6.5-3.5 6.5-8.5 1L4 14z"/>',
    crystal: '<path d="M12 2 19 7v10l-7 5-7-5V7z"/><path d="M5 7l7 4 7-4"/><path d="M12 11v11"/>',
    gem: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/><path d="M10 3 8 9l4 12 4-12-2-6"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>',
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    plug: '<path d="M9 2v6M15 2v6M12 17v5"/><path d="M6 8h12v4a6 6 0 0 1-12 0z"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>'
  };
  var CHIP_ICON = {
    verified: 'check', 'needs-review': 'half-circle', 'needs-confirmation': 'refresh',
    failed: 'x', uncovered: 'circle', immutable: 'lock', decision: 'flag'
  };
  // Sidebar groups by role (README 4.2). Groups without a prototype page link to the gallery.
  var NAV = [
    { id: 'home', label: 'Home', icon: 'home', href: 'p02-home.html' },
    { id: 'work', label: 'Work', icon: 'board', href: 'p06-board.html' },
    { id: 'features', label: 'Features', icon: 'layers', href: 'p10-feature-profile.html' },
    { id: 'quality', label: 'Quality', icon: 'shield-check', href: 'p12-ac-traceability.html' },
    { id: 'integrations', label: 'Integrations', icon: 'plug', href: 'index.html', roles: ['Admin', 'PM'] },
    { id: 'admin', label: 'Admin', icon: 'sliders', href: 'index.html', roles: ['Admin', 'PM'] }
  ];

  // ---- Theme: system / light / dark, remembered per viewer ----
  var THEMES = ['system', 'light', 'dark'];
  function getTheme() { try { return localStorage.getItem('strata-theme') || 'system'; } catch (e) { return 'system'; } }
  function setTheme(t) {
    if (t === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('strata-theme', t); } catch (e) { /* storage blocked */ }
    var b = document.querySelector('.theme-switch');
    if (b) b.textContent = 'Theme: ' + t;
  }
  setTheme(getTheme());

  // ---- Sprite ----
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
    Object.keys(ICONS).map(function (k) { return '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>'; }).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);

  function icon(name, size) {
    return '<svg class="icon' + (size ? ' icon--' + size : '') + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>';
  }
  window.StrataIcons = Object.keys(ICONS);

  function render() {
    var body = document.body;
    var page = body.getAttribute('data-page');
    var role = body.getAttribute('data-role') || 'QA';
    var navItems = NAV.filter(function (n) { return !n.roles || n.roles.indexOf(role) >= 0; });

    var top = document.getElementById('topbar');
    if (top) {
      top.className = 'topbar';
      top.innerHTML =
        '<a class="brand" href="index.html">' + icon('layers') + 'Strata</a>' +
        '<button class="workspace" type="button" aria-label="Switch workspace">Acme Payments' + icon('chevron-down', 16) + '</button>' +
        '<label class="search">' + icon('search', 16) + '<span class="sr-only">Search by item key</span>' +
        '<input type="search" placeholder="Search by key, e.g. KEY-12"></label>' +
        '<span class="spacer"></span>' +
        '<button class="theme-switch" type="button" aria-label="Change color theme">Theme: ' + getTheme() + '</button>' +
        '<span class="lang" aria-label="Language: English. Vietnamese available"><b>EN</b> · VI</span>' +
        '<button class="icon-btn search-btn" type="button" aria-label="Search">' + icon('search') + '</button>' +
        '<button class="icon-btn" type="button" aria-label="Notifications">' + icon('bell') + '</button>' +
        '<span class="avatar" aria-label="Account">TL</span>';
      top.querySelector('.theme-switch').addEventListener('click', function () {
        setTheme(THEMES[(THEMES.indexOf(getTheme()) + 1) % THEMES.length]);
      });
    }

    var side = document.getElementById('sidebar');
    if (side) {
      side.className = 'sidebar';
      side.setAttribute('aria-label', 'Main navigation');
      side.innerHTML = '<div class="overline">Project · KEY</div>' +
        navItems.map(function (n) {
          return '<a class="nav-item" href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : '') + '>' + icon(n.icon) + n.label + '</a>';
        }).join('') +
        '<div class="role">Viewing as <b>' + role + '</b></div>';
    }

    var tab = document.getElementById('tabbar');
    if (tab) {
      tab.className = 'tabbar';
      tab.setAttribute('aria-label', 'Main navigation');
      tab.innerHTML = navItems.slice(0, 4).map(function (n) {
        return '<a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : '') + '>' + icon(n.icon) + n.label + '</a>';
      }).join('');
    }

    var notice = document.getElementById('notice');
    if (notice) {
      notice.className = 'notice';
      notice.setAttribute('role', 'note');
      notice.innerHTML = icon('lock', 16) + '<span>View only on mobile. Open Strata on desktop to edit, move items or review gates.</span>';
    }

    // Status chips: color + icon + label (guidelines 2.4); the label stays in the HTML
    document.querySelectorAll('.chip[data-status]').forEach(function (c) {
      var name = CHIP_ICON[c.getAttribute('data-status')];
      if (name && !c.querySelector('svg')) c.insertAdjacentHTML('afterbegin', icon(name, 14));
    });
    // Inline icons: <i data-icon="stone" data-size="16"></i>
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      el.innerHTML = icon(el.getAttribute('data-icon'), el.getAttribute('data-size'));
      el.setAttribute('aria-hidden', 'true');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
