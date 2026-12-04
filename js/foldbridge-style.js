/* Presentation enhancements only; database records and viewer logic stay in place. */
(() => {
  const normalizePath = path => path.replace(/\/$/, '').toLowerCase() || '/';
  const current = normalizePath(location.pathname);
  document.querySelectorAll('.rc-route-nav a').forEach(link => {
    try {
      const target = normalizePath(new URL(link.href).pathname);
      if (target === current || (target.endsWith('/ribocentre-aptamer') && current.includes('/_posts/'))) {
        link.setAttribute('aria-current', 'page');
        const group = link.closest('.rc-nav-group');
        if (group) {
          const trigger = group.querySelector('.rc-nav-trigger');
          if (trigger) trigger.dataset.active = 'true';
        }
      }
    } catch {}
  });

  const navGroups = [...document.querySelectorAll('.rc-nav-group')];
  let closeTimer = null;
  const clearCloseTimer = () => {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
  };
  const closeNavGroups = except => {
    navGroups.forEach(group => {
      if (group === except) return;
      group.dataset.open = 'false';
      const trigger = group.querySelector('.rc-nav-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };
  const openNavGroup = group => {
    clearCloseTimer();
    closeNavGroups(group);
    group.dataset.open = 'true';
    const trigger = group.querySelector('.rc-nav-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  };
  navGroups.forEach(group => {
    const trigger = group.querySelector('.rc-nav-trigger');
    if (!trigger) return;
    group.addEventListener('mouseenter', () => openNavGroup(group));
    group.addEventListener('mouseleave', () => {
      clearCloseTimer();
      closeTimer = setTimeout(() => {
        if (group.dataset.open === 'true') {
          group.dataset.open = 'false';
          trigger.setAttribute('aria-expanded', 'false');
        }
      }, 120);
    });
    trigger.addEventListener('click', event => {
      event.stopPropagation();
      clearCloseTimer();
      const willOpen = group.dataset.open !== 'true';
      closeNavGroups(willOpen ? group : null);
      group.dataset.open = String(willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      if (!willOpen) trigger.blur();
    });
    group.addEventListener('focusout', event => {
      if (!group.contains(event.relatedTarget)) {
        group.dataset.open = 'false';
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('click', () => { clearCloseTimer(); closeNavGroups(null); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { clearCloseTimer(); closeNavGroups(null); }
  });

  const normalizeLinks = root => {
    if (!window.rcResolveUrl || !root) return;
    root.querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('javascript:')) return;
      if (/\/_posts\//i.test(raw) || /^https?:\/\/aptamer\.ribocentre\.org(\/|$)/i.test(raw)) {
        const resolved = window.rcResolveUrl(raw);
        if (resolved && resolved !== raw) a.setAttribute('href', resolved);
      }
    });
  };
  normalizeLinks(document);

  document.addEventListener('click', event => {
    const a = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!a || !window.rcResolveUrl) return;
    const raw = a.getAttribute('href');
    if (raw && (/\/_posts\//i.test(raw) || /^https?:\/\/aptamer\.ribocentre\.org(\/|$)/i.test(raw))) {
      const resolved = window.rcResolveUrl(raw);
      if (resolved && resolved !== raw) a.setAttribute('href', resolved);
    }
  }, true);

  const wrapTables = () => {
    normalizeLinks(document);
    document.querySelectorAll('.rc-main .dataTables_wrapper table.dataTable').forEach(table => {
      if (table.closest('.rc-dt-table-wrap, .msp-plugin, .table-responsive')) return;
      table.classList.add('rc-dt-wrapped');
      const inner = document.createElement('div');
      inner.className = 'rc-dt-table-wrap';
      inner.tabIndex = 0;
      inner.setAttribute('role', 'region');
      inner.setAttribute('aria-label', 'Scrollable data table');
      table.before(inner);
      inner.append(table);
    });
    document.querySelectorAll('.rc-main table.table-style1, .rc-main .post-content > table').forEach(table => {
      if (table.closest('.rc-table-scroll, .rc-dt-table-wrap, .dataTables_wrapper, .table-responsive, .msp-plugin')) return;
      const wrap = document.createElement('div');
      wrap.className = 'rc-table-scroll';
      wrap.tabIndex = 0;
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', 'Scrollable data table');
      table.before(wrap);
      wrap.append(table);
    });
  };
  wrapTables();
  if (window.jQuery) window.jQuery(document).on('init.dt', wrapTables);
  const rcMain = document.querySelector('.rc-main');
  if (rcMain && typeof MutationObserver === 'function') {
    new MutationObserver(() => {
      normalizeLinks(rcMain);
      if (rcMain.querySelector('.dataTables_wrapper table.dataTable:not(.rc-dt-wrapped)')) {
        wrapTables();
      }
    }).observe(rcMain, { childList: true, subtree: true });
  }

  const menu = document.querySelector('.rc-menu-trigger');
  if (menu) {
    const header = menu.closest('.rc-header');
    menu.hidden = false;
    header.dataset.menu = 'closed';
    menu.addEventListener('click', () => {
      const open = header.dataset.menu !== 'open';
      header.dataset.menu = open ? 'open' : 'closed';
      menu.setAttribute('aria-expanded', String(open));
    });
  }
})();
