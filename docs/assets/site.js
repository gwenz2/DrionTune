document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation drawer
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (toggleBtn && mobileNav) {
    const closeMenu = () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };
    toggleBtn.addEventListener('click', () => {
      const open = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) closeMenu();
    });
  }

  // 2. Tabs (supports URL hashes)
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panes = group.querySelectorAll('[data-tab-pane]');
    const activate = (id) => {
      let matched = false;
      buttons.forEach((btn) => {
        const active = btn.dataset.tabTarget === id;
        if (active) matched = true;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (!matched) return;
      panes.forEach((pane) => {
        pane.classList.toggle('is-active', pane.id === id);
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn.dataset.tabTarget));
    });

    const hashMap = {
      '#direct-adb': 'tab-direct',
      '#shizuku': 'tab-wireless',
      '#activator': 'tab-activator',
      '#pc-guide': 'tab-pc',
      '#pc': 'tab-pc',
      '#pc-adb': 'tab-adb',
    };
    if (hashMap[window.location.hash]) {
      activate(hashMap[window.location.hash]);
    }
  });

  // 3. Copy buttons for commands / SHA-256
  const fallbackCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      const original = btn.textContent;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {
        copied = false;
      }
      if (!copied) copied = fallbackCopy(text);
      btn.textContent = copied ? 'Copied' : 'Select & Copy';
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  });

  // 4. Expandable player reviews toggle
  const reviewsToggle = document.querySelector('[data-reviews-toggle]');
  const reviewsGrid = document.querySelector('[data-reviews-grid]');
  if (reviewsToggle && reviewsGrid) {
    reviewsToggle.addEventListener('click', () => {
      const expanded = reviewsGrid.classList.toggle('is-expanded');
      reviewsToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      reviewsToggle.textContent = expanded ? 'Show fewer reviews' : 'Show all 10 player reviews';
    });
  }
});
