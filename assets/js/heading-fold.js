/**
 * Mimrot - Minimal Collapsible & Linkable Headings (H2-H4)
 * Pure vanilla JS, zero dependencies.
 */
(function () {
  'use strict';

  const LEVELS = { H2: 2, H3: 3, H4: 4 };
  const NS = 'http://www.w3.org/2000/svg';

  const levelOf = (el) => (el && el.nodeType === 1 ? LEVELS[el.tagName] || 0 : 0);

  const slugify = (text) =>
    String(text || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section';

  function icon(kind) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.45');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const paths =
      kind === 'chevron'
        ? ['M4 6l4 4 4-4']
        : [
            'M6.7 9.3a3 3 0 0 0 4.3 0l1.8-1.8a3 3 0 0 0-4.3-4.3L7.5 4.2',
            'M9.3 6.7a3 3 0 0 0-4.3 0L3.2 8.5a3 3 0 0 0 4.3 4.3l1-1',
          ];

    paths.forEach((d) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      try {
        const ok = document.execCommand('copy');
        ta.remove();
        ok ? resolve() : reject();
      } catch (err) {
        ta.remove();
        reject(err);
      }
    });
  }

  function enhanceRoot(root) {
    if (!root || root.dataset.hfReady === '1') return;
    root.dataset.hfReady = '1';

    let baseUrl = window.location.href.split('#')[0];
    if (root.dataset.hfPermalink) {
      try {
        baseUrl = new URL(root.dataset.hfPermalink, window.location.href).href.split('#')[0];
      } catch {
        baseUrl = root.dataset.hfPermalink.split('#')[0];
      }
    }

    // Ensure every H2-H4 has a unique, stable anchor ID (preserving existing IDs)
    const usedIds = new Set(Array.from(document.querySelectorAll('[id]'), (el) => el.id));
    root.querySelectorAll('h2, h3, h4').forEach((h) => {
      if (h.id && h.id.trim()) {
        usedIds.add(h.id.trim());
        return;
      }
      const base = slugify(h.textContent);
      let id = base;
      let n = 2;
      while (usedIds.has(id)) id = `${base}-${n++}`;
      usedIds.add(id);
      h.id = id;
    });

    const sections = new Map();

    function setCollapsed(sec, collapsed, animate) {
      if (sec.collapsed === collapsed) return;
      sec.collapsed = collapsed;

      clearTimeout(sec.timer);
      if (animate) {
        sec.panel.classList.add('is-animating');
        sec.timer = setTimeout(() => sec.panel.classList.remove('is-animating'), 210);
      } else {
        sec.panel.classList.remove('is-animating');
      }

      sec.heading.classList.toggle('is-collapsed', collapsed);
      sec.panel.classList.toggle('is-collapsed', collapsed);
      sec.toggle.setAttribute('aria-expanded', String(!collapsed));
      sec.toggle.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Collapse'} ${sec.label}`);
      sec.panel.inert = collapsed;
      if (collapsed) sec.panel.setAttribute('aria-hidden', 'true');
      else sec.panel.removeAttribute('aria-hidden');
    }

    function buildCopyButton(heading) {
      const slot = document.createElement('span');
      slot.className = 'hf-copy-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hf-copy-btn';
      btn.setAttribute('aria-label', 'Copy link to section');
      btn.appendChild(icon('link'));

      const toast = document.createElement('span');
      toast.className = 'hf-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');

      let hideTimer = null;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        copyText(`${baseUrl}#${encodeURIComponent(heading.id)}`).then(
          () => {
            btn.classList.add('is-copied');
            toast.textContent = 'Copied';
            toast.classList.add('is-visible');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
              btn.classList.remove('is-copied');
              toast.classList.remove('is-visible');
            }, 1400);
          },
          () => {}
        );
      });

      slot.append(btn, toast);
      return slot;
    }

    function enhanceHeading(heading, panel) {
      const label = heading.textContent.trim();
      const hasLink = Boolean(heading.querySelector('a'));
      const textSpan = document.createElement('span');
      textSpan.className = 'hf-heading-text';
      while (heading.firstChild) textSpan.appendChild(heading.firstChild);

      heading.classList.add('hf-heading');

      if (panel) {
        const toggle = document.createElement(hasLink ? 'span' : 'button');
        toggle.className = 'hf-toggle';
        if (hasLink) {
          toggle.setAttribute('role', 'button');
          toggle.setAttribute('tabindex', '0');
        } else {
          toggle.type = 'button';
        }

        const panelId = `hf-panel-${heading.id}`;
        panel.id = panelId;
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-controls', panelId);
        toggle.setAttribute('aria-label', `Collapse ${label}`);

        const chev = document.createElement('span');
        chev.className = 'hf-chevron';
        chev.setAttribute('aria-hidden', 'true');
        chev.appendChild(icon('chevron'));

        toggle.append(chev, textSpan);

        const sec = { heading, toggle, panel, label, collapsed: false, timer: null };
        sections.set(heading.id, sec);

        const flip = () => setCollapsed(sec, !sec.collapsed, true);
        toggle.addEventListener('click', (e) => {
          if (hasLink && e.target.closest('a')) return;
          flip();
        });
        if (hasLink) {
          toggle.addEventListener('keydown', (e) => {
            if (e.target.closest('a')) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              flip();
            }
          });
        }

        heading.appendChild(toggle);
      } else {
        heading.appendChild(textSpan);
      }

      heading.appendChild(buildCopyButton(heading));
    }

    function partition(container) {
      const nodes = Array.from(container.childNodes);
      for (let i = 0; i < nodes.length; ) {
        const heading = nodes[i];
        const level = levelOf(heading);
        if (!level) {
          i++;
          continue;
        }

        const body = [];
        let j = i + 1;
        while (j < nodes.length) {
          const nextLevel = levelOf(nodes[j]);
          if (nextLevel && nextLevel <= level) break;
          body.push(nodes[j++]);
        }

        const hasBody = body.some((n) => n.nodeType === 1 || n.textContent.trim() !== '');
        if (hasBody) {
          const panel = document.createElement('div');
          panel.className = 'hf-panel';
          panel.dataset.hfFor = heading.id;

          const inner = document.createElement('div');
          inner.className = 'hf-panel-inner';
          body.forEach((n) => inner.appendChild(n));
          panel.appendChild(inner);

          heading.parentNode.insertBefore(panel, heading.nextSibling);
          enhanceHeading(heading, panel);
          partition(inner);
        } else {
          enhanceHeading(heading, null);
        }
        i = j;
      }
    }

    partition(root);

    function revealHash(hash, shouldScroll) {
      let id = String(hash || '').replace(/^#/, '');
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep raw hash
      }
      const target = id && document.getElementById(id);
      if (!target || !root.contains(target)) return;

      let p = target.parentElement && target.parentElement.closest('.hf-panel');
      while (p && root.contains(p)) {
        const owner = sections.get(p.dataset.hfFor);
        if (owner) setCollapsed(owner, false, false);
        p = p.parentElement && p.parentElement.closest('.hf-panel');
      }
      const own = sections.get(id);
      if (own) setCollapsed(own, false, false);

      if (shouldScroll) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    }

    if (window.location.hash) revealHash(window.location.hash, true);
    window.addEventListener('hashchange', () => revealHash(window.location.hash, true));
    document.addEventListener(
      'click',
      (e) => {
        const a = e.target && e.target.closest && e.target.closest('a[href^="#"]');
        if (a) revealHash(a.getAttribute('href'), false);
      },
      true
    );
  }

  const init = () => document.querySelectorAll('.hf-content[data-hf-root="1"]').forEach(enhanceRoot);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
