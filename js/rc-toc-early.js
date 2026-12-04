/* Mounts the collapsible sidebar TOC and header active state as soon as the anchor list is parsed. */
(() => {
  const normalizePath = path => path.replace(/\/$/, '').toLowerCase() || '/';
  const current = normalizePath(location.pathname);

  // Immediately highlight current section in primary nav
  document.querySelectorAll('.rc-route-nav a').forEach(link => {
    try {
      const target = normalizePath(new URL(link.href).pathname);
      const match = target === current ||
        (target.endsWith('/ribocentre-aptamer') && current.includes('/_posts/'));
      if (match) {
        link.setAttribute('aria-current', 'page');
        const group = link.closest('.rc-nav-group');
        const trigger = group && group.querySelector('.rc-nav-trigger');
        if (trigger) trigger.dataset.active = 'true';
      }
    } catch {}
  });

  const findTocEntries = contentRow => {
    // 1. Aptamer detail pages & Help page (.section-title[id], .header_box[id], .post-content h2[id])
    const seen = new Set();
    const sectionTitles = [...contentRow.querySelectorAll('.section-title[id], .header_box[id], .post-content h2[id]')].filter(el => {
      if (!el.id || seen.has(el.id)) return false;
      seen.add(el.id);
      return el.textContent.trim().length > 0;
    });
    if (sectionTitles.length >= 2) {
      return {
        entries: sectionTitles.map(el => ({
          href: '#' + el.id,
          label: el.textContent.trim().replace(/\s+/g, ' '),
          target: el
        })),
        hideEls: []
      };
    }

    // 2. Legacy anchor lists (#click-into-different-sections + UL)
    const legacyHeading = contentRow.querySelector('#click-into-different-sections');
    if (legacyHeading && legacyHeading.nextElementSibling && legacyHeading.nextElementSibling.tagName === 'UL') {
      const ul = legacyHeading.nextElementSibling;
      const anchors = [...ul.querySelectorAll('a[href^="#"]')];
      if (anchors.length >= 2) {
        return {
          entries: anchors.map(a => {
            const href = a.getAttribute('href');
            const rawId = decodeURIComponent(href.slice(1));
            return {
              href,
              label: a.textContent.trim().replace(/\s+/g, ' '),
              target: document.getElementById(rawId) || document.querySelector('[name="' + CSS.escape(rawId) + '"]')
            };
          }),
          hideEls: [legacyHeading, ul]
        };
      }
    }

    // 3. Anchor-only .button-container
    const btnBoxes = contentRow.querySelectorAll('.button-container');
    for (const box of btnBoxes) {
      const anchors = [...box.querySelectorAll('a[href^="#"]')];
      if (anchors.length >= 2 && !box.querySelector('button')) {
        const prev = box.previousElementSibling;
        const hideEls = [box];
        if (prev && /click (the buttons|into different)/i.test(prev.textContent)) hideEls.push(prev);
        return {
          entries: anchors.map(a => {
            const href = a.getAttribute('href');
            const rawId = decodeURIComponent(href.slice(1));
            return {
              href,
              label: a.textContent.trim().replace(/&/g, ' & ').replace(/\s+/g, ' '),
              target: document.getElementById(rawId) || document.querySelector('[name="' + CSS.escape(rawId) + '"]')
            };
          }),
          hideEls
        };
      }
    }
    return null;
  };

  const mountToc = (contentRow, spec) => {
    if (contentRow.dataset.tocMounted === 'true') return;
    contentRow.dataset.tocMounted = 'true';

    const toc = document.createElement('aside');
    toc.className = 'rc-doc-toc';
    toc.setAttribute('aria-label', 'On this page');

    const head = document.createElement('div');
    head.className = 'rc-toc-head';

    const title = document.createElement('p');
    title.className = 'rc-toc-title';
    title.textContent = 'On this page';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'rc-toc-toggle';

    const iconCollapse = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M5.5 2.5v11"/><path d="M11 6l-2 2 2 2"/></svg>';
    const iconExpand = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M5.5 2.5v11"/><path d="M9 6l2 2-2 2"/></svg>';

    const setCollapsed = collapsed => {
      contentRow.dataset.toc = collapsed ? 'collapsed' : 'open';
      toggleBtn.setAttribute('aria-expanded', String(!collapsed));
      toggleBtn.setAttribute('aria-label', collapsed ? 'Expand section directory' : 'Collapse section directory');
      toggleBtn.title = collapsed ? 'Expand directory' : 'Collapse directory';
      toggleBtn.innerHTML = collapsed ? iconExpand : iconCollapse;
    };

    toggleBtn.addEventListener('click', () => {
      const next = contentRow.dataset.toc !== 'collapsed';
      setCollapsed(next);
      try { sessionStorage.setItem('rc-toc-collapsed', String(next)); } catch {}
    });

    head.append(title, toggleBtn);

    const nav = document.createElement('nav');
    nav.className = 'rc-toc-list';

    const items = [];
    const setActive = activeLink => {
      items.forEach(({ link }) => {
        if (link === activeLink) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    spec.entries.forEach(entry => {
      if (entry.target) entry.target.classList.add('rc-toc-target');
      const link = document.createElement('a');
      link.className = 'rc-toc-link';
      link.href = entry.href;
      link.textContent = entry.label;
      link.addEventListener('click', event => {
        if (!entry.target) return;
        event.preventDefault();
        entry.target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', entry.href);
        setActive(link);
        link.blur();
      });
      nav.append(link);
      items.push({ link, target: entry.target });
    });

    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'rc-toc-top';
    topBtn.textContent = '↑ Back to top';
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    toc.append(head, nav, topBtn);
    spec.hideEls.forEach(el => { if (el) el.hidden = true; });

    contentRow.classList.add('rc-has-toc');
    contentRow.prepend(toc);

    let savedCollapsed = null;
    try { savedCollapsed = sessionStorage.getItem('rc-toc-collapsed'); } catch {}
    setCollapsed(savedCollapsed !== null ? savedCollapsed === 'true' : window.innerWidth <= 1080);

    let ticking = false;
    const updateActive = () => {
      ticking = false;
      const valid = items.filter(it => it.target);
      if (!valid.length) return;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActive(valid[valid.length - 1].link);
        return;
      }
      let active = valid[0];
      for (const item of valid) {
        if (item.target.getBoundingClientRect().top <= 120) active = item;
      }
      setActive(active.link);
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    }, { passive: true });
    updateActive();
  };

  const tryMount = () => {
    const contentRow = document.querySelector('.rc-main .rc-content-row');
    if (!contentRow || contentRow.dataset.tocMounted === 'true' || document.body.classList.contains('rc-home')) return;
    const spec = findTocEntries(contentRow);
    if (spec) mountToc(contentRow, spec);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryMount, { once: true });
  } else {
    tryMount();
  }
})();
