/**
 * Mimrot Theme Core JavaScript Utilities
 *
 * @package Mimrot
 * @version 1.2.3
 */
(function () {
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('copy-toast');
    if (!toast) return;
    const label = toast.querySelector('span');
    if (label && message) {
      label.textContent = message;
    }
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('Copy command failed'));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  function syncThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (!themeBtn) return;
    themeBtn.setAttribute('aria-pressed', String(isDark));
    themeBtn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    const sunIcon = themeBtn.querySelector('.sun-icon');
    const moonIcon = themeBtn.querySelector('.moon-icon');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = isDark ? 'block' : 'none';
      moonIcon.style.display = isDark ? 'none' : 'block';
    }
  }

  window.MimrotMain = {
    toggleTheme: function () {
      const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem('mimrot_theme', nextTheme);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      syncThemeIcons();
    },

    showToast: showToast,

    copyCurrentUrl: function () {
      copyText(window.location.href)
        .then(() => showToast('Article URL copied to clipboard!'))
        .catch(() => showToast('Unable to copy URL in this browser.'));
    },
  };

  window.CloudTechMain = window.MimrotMain;

  document.addEventListener('DOMContentLoaded', () => {
    syncThemeIcons();

    // Theme Toggle Button
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        window.MimrotMain.toggleTheme();
      });
    }

    // Search Modal Controls (Click + Cmd/Ctrl+K + Escape)
    const searchTrigger = document.getElementById('search-modal-trigger');
    const searchModal = document.getElementById('search-modal');
    const searchClose = document.getElementById('search-modal-close');

    function openSearchModal() {
      if (!searchModal) return;
      searchModal.classList.add('is-open');
      searchModal.setAttribute('aria-hidden', 'false');
      const input = searchModal.querySelector('input[type="search"]');
      if (input) {
        input.focus();
        input.select();
      }
    }

    function closeSearchModal() {
      if (!searchModal) return;
      searchModal.classList.remove('is-open');
      searchModal.setAttribute('aria-hidden', 'true');
    }

    if (searchTrigger && searchModal) {
      searchTrigger.addEventListener('click', openSearchModal);
    }

    if (searchClose && searchModal) {
      searchClose.addEventListener('click', closeSearchModal);
    }

    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearchModal();
      });
    }

    // Mobile Navigation Drawer Controls
    const mobileMenuBtn = document.getElementById('mobile-menu-trigger');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const mobileDrawerClose = document.getElementById('mobile-nav-close');

    function setMobileDrawer(open) {
      if (!mobileDrawer || !mobileMenuBtn) return;
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    }

    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.contains('is-open');
        setMobileDrawer(!isOpen);
      });
    }

    if (mobileDrawerClose) {
      mobileDrawerClose.addEventListener('click', () => setMobileDrawer(false));
    }

    if (mobileDrawer) {
      mobileDrawer.addEventListener('click', (e) => {
        if (e.target === mobileDrawer) setMobileDrawer(false);
      });
    }

    // Global Keyboard Shortcuts: Cmd/Ctrl+K for Search, Escape to close overlays
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (searchModal) {
          e.preventDefault();
          if (searchModal.classList.contains('is-open')) {
            closeSearchModal();
          } else {
            openSearchModal();
          }
        }
      } else if (e.key === 'Escape') {
        if (searchModal && searchModal.classList.contains('is-open')) {
          closeSearchModal();
        }
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
          setMobileDrawer(false);
        }
      }
    });

    // Safe Comment Reply Controls
    const parentIdInput = document.getElementById('comment-parent-id');
    const replyTitleText = document.getElementById('reply-title-text');
    const cancelReplyLink = document.getElementById('cancel-comment-reply-link');
    const commentTextarea = document.getElementById('comment');

    document.querySelectorAll('.comment-reply-link[data-reply-id]').forEach((link) => {
      link.addEventListener('click', () => {
        const replyId = link.getAttribute('data-reply-id') || '';
        const replyAuthor = link.getAttribute('data-reply-author') || '';
        if (parentIdInput) parentIdInput.value = replyId;
        if (replyTitleText) replyTitleText.textContent = `LEAVE A REPLY TO ${replyAuthor.toUpperCase()}`;
        if (cancelReplyLink) cancelReplyLink.classList.add('is-visible');
        if (commentTextarea) {
          setTimeout(() => commentTextarea.focus(), 100);
        }
      });
    });

    if (cancelReplyLink) {
      cancelReplyLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (parentIdInput) parentIdInput.value = '';
        if (replyTitleText) replyTitleText.textContent = 'LEAVE A COMMENT';
        cancelReplyLink.classList.remove('is-visible');
      });
    }

    // Code Block Header Framing (Language Label + Copy Button, never overlaps code)
    document.querySelectorAll('.entry-content pre').forEach((pre) => {
      const codeEl = pre.querySelector('code');
      if (!codeEl || pre.parentElement?.classList.contains('code-block-frame')) return;

      const langAttr = pre.getAttribute('data-lang') || '';
      const langClassMatch = (codeEl.className || '').match(/language-([a-z0-9#+-]+)/i);
      const langLabel = (langAttr || (langClassMatch ? langClassMatch[1] : 'code')).toUpperCase();

      const frame = document.createElement('div');
      frame.className = 'code-block-frame';

      const header = document.createElement('div');
      header.className = 'code-block-header';

      const langSpan = document.createElement('span');
      langSpan.className = 'code-block-lang';
      langSpan.textContent = langLabel;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy-btn';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy code snippet');

      btn.addEventListener('click', () => {
        copyText(codeEl.textContent || '')
          .then(() => {
            btn.textContent = 'Copied';
            btn.classList.add('copied');
            showToast('Code snippet copied to clipboard!');
            setTimeout(() => {
              btn.textContent = 'Copy';
              btn.classList.remove('copied');
            }, 1800);
          })
          .catch(() => showToast('Unable to copy code snippet.'));
      });

      header.appendChild(langSpan);
      header.appendChild(btn);

      pre.parentNode.insertBefore(frame, pre);
      frame.appendChild(header);
      frame.appendChild(pre);
    });

    // Reading Progress Bar for Articles & Pages
    const progressBar = document.getElementById('reading-progress-bar');
    const articleContent = document.querySelector('.entry-content');
    if (progressBar && articleContent) {
      let progressTicking = false;
      const updateReadingProgress = () => {
        const rect = articleContent.getBoundingClientRect();
        const totalScrollable = Math.max(1, articleContent.offsetHeight - window.innerHeight * 0.45);
        const progressed = Math.min(Math.max(0, -rect.top + 80), totalScrollable);
        const ratio = Math.min(1, Math.max(0, progressed / totalScrollable));
        progressBar.style.transform = `scaleX(${ratio})`;
        progressTicking = false;
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!progressTicking) {
            progressTicking = true;
            window.requestAnimationFrame(updateReadingProgress);
          }
        },
        { passive: true }
      );
      window.addEventListener('resize', updateReadingProgress);
      updateReadingProgress();
    }
  });
})();
