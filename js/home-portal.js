(() => {
  /* 1. Hero Search Live Autocomplete over search.json */
  const heroInput = document.getElementById('rc-hero-query');
  const suggestBox = document.getElementById('rc-hero-suggest');
  const searchForm = heroInput && heroInput.closest('form');
  const baseurl = (window.DASHBOARD_CONFIG && window.DASHBOARD_CONFIG.baseurl) || '';

  let records = [];
  let loaded = false;

  const escapeHtml = str => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const extractMeta = item => {
    const tags = String(item.tags || '');
    const cat = (tags.match(/Category:([^,]+)/) || [])[1] || item.category || '';
    const yr = (tags.match(/Year:(\d{4})/) || [])[1] || '';
    const type = (tags.match(/Type:([^,]+)/) || [])[1] || '';
    return { cat: cat.trim(), yr: yr.trim(), type: type.trim() };
  };

  const resolveUrl = raw => {
    if (!raw) return baseurl + '/advanced-search/';
    if (/^https?:\/\//i.test(raw)) return raw;
    if (baseurl && raw.startsWith(baseurl + '/')) return raw;
    return baseurl + (raw.startsWith('/') ? raw : '/' + raw);
  };

  const loadIndex = async () => {
    if (loaded) return;
    loaded = true;
    try {
      const res = await fetch(baseurl + '/search.json');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data)) {
        records = data.filter(item => item && item.title);
      }
    } catch {}
  };

  const renderSuggest = rawQuery => {
    if (!suggestBox) return;
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      suggestBox.hidden = true;
      suggestBox.innerHTML = '';
      return;
    }

    const matches = records.filter(item => {
      const hay = `${item.title} ${item.tags || ''} ${item.category || ''} ${(item.content || '').slice(0, 400)}`.toLowerCase();
      return hay.includes(q);
    });

    // Prioritize title matches
    matches.sort((a, b) => {
      const at = a.title.toLowerCase().includes(q) ? 0 : 1;
      const bt = b.title.toLowerCase().includes(q) ? 0 : 1;
      return at - bt || a.title.localeCompare(b.title);
    });

    const top = matches.slice(0, 6);
    const searchUrl = baseurl + '/advanced-search/?q=' + encodeURIComponent(rawQuery.trim());

    if (!top.length) {
      suggestBox.innerHTML = `<a class="rc-suggest-footer" href="${searchUrl}">Search all records for "${escapeHtml(rawQuery.trim())}" →</a>`;
      suggestBox.hidden = false;
      return;
    }

    const rows = top.map(item => {
      const meta = extractMeta(item);
      const sub = [meta.type, meta.cat].filter(Boolean).join(' · ');
      return `
        <a class="rc-suggest-item" role="option" href="${resolveUrl(item.url)}">
          <span class="rc-suggest-main">
            <strong>${escapeHtml(item.title)}</strong>
            ${sub ? `<span>${escapeHtml(sub)}</span>` : ''}
          </span>
          ${meta.yr ? `<span class="rc-suggest-meta">${escapeHtml(meta.yr)}</span>` : ''}
        </a>`;
    }).join('');

    suggestBox.innerHTML = rows + `<a class="rc-suggest-footer" href="${searchUrl}">View all ${matches.length} matching records in Advanced Search →</a>`;
    suggestBox.hidden = false;
  };

  if (heroInput && suggestBox) {
    heroInput.addEventListener('focus', () => { loadIndex().then(() => { if (heroInput.value.trim()) renderSuggest(heroInput.value); }); });
    heroInput.addEventListener('input', () => { loadIndex().then(() => renderSuggest(heroInput.value)); });

    document.addEventListener('click', event => {
      if (!searchForm.contains(event.target)) suggestBox.hidden = true;
    });
    heroInput.addEventListener('keydown', event => {
      if (event.key === 'Escape') suggestBox.hidden = true;
    });

    document.querySelectorAll('.rc-hero-chip[data-example]').forEach(chip => {
      chip.addEventListener('click', () => {
        heroInput.value = chip.dataset.example || '';
        heroInput.focus();
        loadIndex().then(() => renderSuggest(heroInput.value));
      });
    });
  }

  /* 2. Band 2: Interactive Aptamer Overview Atlas Switcher */
  const atlas = document.querySelector('[data-rc-atlas]');
  if (atlas) {
    const img = atlas.querySelector('[data-atlas-img]');
    const badge = atlas.querySelector('[data-atlas-badge]');
    const nameEl = atlas.querySelector('[data-atlas-name]');
    const summaryEl = atlas.querySelector('[data-atlas-summary]');
    const linkEl = atlas.querySelector('[data-atlas-link]');
    const buttons = [...atlas.querySelectorAll('.rc-atlas-select')];

    const activate = btn => {
      buttons.forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      if (img) {
        img.src = btn.dataset.src || '';
        img.alt = btn.dataset.alt || btn.dataset.title || '';
      }
      if (badge) badge.textContent = btn.dataset.badge || '';
      if (nameEl) nameEl.textContent = btn.dataset.title || '';
      if (summaryEl) summaryEl.textContent = btn.dataset.summary || '';
      if (linkEl) {
        linkEl.href = btn.dataset.href || '#';
        linkEl.textContent = btn.dataset.cta || 'Explore section →';
      }
    };

    buttons.forEach(btn => {
      btn.addEventListener('click', () => activate(btn));
    });
  }

  /* 3. Band 5: Copy Citation Button */
  const copyBtn = document.querySelector('[data-copy-citation]');
  if (copyBtn) {
    const citationText = 'Zhizhong Lu, Hao Sun, Bo Fu, Ying Ao, Jiali Wang, Ke Chen, Yuhang Luo, Linfei Li, Zhaoji Qiu, Jiaxin Zhao, Yuxuan Sun, Zhijie Tan, Qiaozhen Liu, Yangyi Ren, Ziyu Guo, Xiaoxue Chen, Yuanlin He, Yingying Zhao, Yixin Chen, Mengxiao Li, Xuemei Peng, Baowei Huang, Shuang Zhu, Lin Huang, Zhichao Miao. Ribocentre-aptamer: an integrative, structure-focused database for RNA aptamers. Nucleic Acids Research. 2025; gkaf1016. https://doi.org/10.1093/nar/gkaf1016';
    copyBtn.addEventListener('click', () => {
      const done = () => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(() => { copyBtn.textContent = orig; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(citationText).then(done).catch(() => {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = citationText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        done();
      }
    });
  }
})();
