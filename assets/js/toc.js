/**
 * Mimrot - Animated Table of Contents & Scroll-Spy Engine
 * Syncs desktop sticky TOC and mobile/tablet collapsible TOC across scroll, clicks, and resize.
 */
document.addEventListener('DOMContentLoaded', () => {
  const contentArea = document.querySelector('.entry-content');
  const tocList = document.getElementById('toc-list');
  const tocWrapper = document.getElementById('toc-wrapper');
  const mobileToc = document.getElementById('mobile-toc');
  const mobileTocList = document.getElementById('mobile-toc-list');

  if (!contentArea || (!tocList && !mobileTocList)) return;

  const headings = Array.from(contentArea.querySelectorAll('h2, h3'));
  if (headings.length === 0) {
    if (tocWrapper) tocWrapper.style.display = 'none';
    if (mobileToc) mobileToc.style.display = 'none';
    return;
  }

  let listWrapper = null;
  let activeBar = null;

  if (tocList) {
    listWrapper = tocList.parentElement;
    if (!listWrapper || !listWrapper.classList.contains('toc-list-wrapper')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'toc-list-wrapper';
      tocList.parentNode.insertBefore(wrapper, tocList);
      wrapper.appendChild(tocList);
      listWrapper = wrapper;
    }

    let trackLine = listWrapper.querySelector('.toc-track-line');
    if (!trackLine) {
      trackLine = document.createElement('div');
      trackLine.className = 'toc-track-line';
      listWrapper.prepend(trackLine);
    }

    activeBar = listWrapper.querySelector('.toc-active-bar');
    if (!activeBar) {
      activeBar = document.createElement('div');
      activeBar.className = 'toc-active-bar';
      listWrapper.prepend(activeBar);
    }

    tocList.innerHTML = '';
  }

  if (mobileTocList) {
    mobileTocList.innerHTML = '';
  }

  const usedIds = new Set();
  const tocItems = [];

  headings.forEach((heading, index) => {
    const labelNode = heading.querySelector('.hf-heading-text') || heading;
    const headingText = labelNode.textContent.trim();

    const baseId = heading.id
      ? heading.id.trim()
      : headingText
          .normalize('NFKD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || `section-${index + 1}`;

    let uniqueId = baseId;
    let suffix = 2;
    while (usedIds.has(uniqueId)) {
      uniqueId = `${baseId}-${suffix++}`;
    }
    usedIds.add(uniqueId);
    heading.id = uniqueId;

    const levelClass = `level-${heading.tagName.toLowerCase()}`;

    let desktopLi = null;
    let desktopLink = null;

    if (tocList) {
      desktopLi = document.createElement('li');
      desktopLi.className = `toc-item ${levelClass}`;

      desktopLink = document.createElement('a');
      desktopLink.href = `#${uniqueId}`;
      desktopLink.textContent = headingText;

      desktopLink.addEventListener('click', (e) => {
        e.preventDefault();
        scrollToHeading(uniqueId, index);
      });

      desktopLi.appendChild(desktopLink);
      tocList.appendChild(desktopLi);
    }

    let mobileLi = null;
    let mobileLink = null;

    if (mobileTocList) {
      mobileLi = document.createElement('li');
      mobileLi.className = `mobile-toc-item ${levelClass}`;

      mobileLink = document.createElement('a');
      mobileLink.href = `#${uniqueId}`;
      mobileLink.textContent = headingText;

      mobileLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (mobileToc) mobileToc.removeAttribute('open');
        scrollToHeading(uniqueId, index);
      });

      mobileLi.appendChild(mobileLink);
      mobileTocList.appendChild(mobileLi);
    }

    tocItems.push({ heading, desktopLi, desktopLink, mobileLi, mobileLink });
  });

  let currentActiveIndex = 0;

  function scrollToHeading(id, index) {
    const targetElement = document.getElementById(id);
    if (!targetElement) return;
    setActiveIndex(index);
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => {
      targetElement.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
    if (history.replaceState) {
      history.replaceState(null, '', `#${id}`);
    }
  }

  function updateActiveIndicator(activeItem) {
    if (!activeItem || !activeBar || !listWrapper) return;
    const wrapperRect = listWrapper.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    if (wrapperRect.height === 0 || itemRect.height === 0) return;

    const topOffset = itemRect.top - wrapperRect.top;
    activeBar.style.transform = `translateY(${topOffset}px)`;
    activeBar.style.height = `${itemRect.height}px`;
    activeBar.style.opacity = '1';
  }

  function setActiveIndex(targetIndex) {
    if (targetIndex < 0 || targetIndex >= tocItems.length) return;
    currentActiveIndex = targetIndex;

    tocItems.forEach((item, idx) => {
      const isActive = idx === targetIndex;
      if (item.desktopLi && item.desktopLink) {
        item.desktopLi.classList.toggle('active', isActive);
        if (isActive) item.desktopLink.setAttribute('aria-current', 'location');
        else item.desktopLink.removeAttribute('aria-current');
      }
      if (item.mobileLi && item.mobileLink) {
        item.mobileLi.classList.toggle('active', isActive);
        if (isActive) item.mobileLink.setAttribute('aria-current', 'location');
        else item.mobileLink.removeAttribute('aria-current');
      }
    });

    if (tocItems[targetIndex].desktopLi) {
      updateActiveIndicator(tocItems[targetIndex].desktopLi);
    }
  }

  function computeActiveOnScroll() {
    const scrollOffset = 120;
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    if (nearBottom) {
      if (currentActiveIndex !== tocItems.length - 1) {
        setActiveIndex(tocItems.length - 1);
      }
      return;
    }

    let activeIdx = 0;
    for (let i = 0; i < tocItems.length; i++) {
      const rect = tocItems[i].heading.getBoundingClientRect();
      if (rect.top <= scrollOffset) {
        activeIdx = i;
      } else {
        break;
      }
    }
    if (activeIdx !== currentActiveIndex) {
      setActiveIndex(activeIdx);
    }
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          computeActiveOnScroll();
          ticking = false;
        });
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    const current = tocItems[currentActiveIndex];
    if (current && current.desktopLi) {
      updateActiveIndicator(current.desktopLi);
    }
  });

  const initialHash = window.location.hash ? window.location.hash.slice(1) : '';
  const hashIdx = initialHash
    ? tocItems.findIndex((item) => item.heading.id === initialHash)
    : -1;
  setActiveIndex(hashIdx >= 0 ? hashIdx : 0);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const current = tocItems[currentActiveIndex];
      if (current && current.desktopLi) {
        updateActiveIndicator(current.desktopLi);
      }
    });
  }
});
