/**
 * Mimrot Theme Core JavaScript Utilities
 *
 * @package Mimrot
 * @version 1.2.1
 */
window.MimrotMain = {
  // Toggle Dark/Light Mode
  toggleTheme: function () {
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('mimrot_theme', currentTheme);
  },

  // Copy URL with toast notification
  copyCurrentUrl: function (btnElement) {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      const toast = document.getElementById('copy-toast');
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 3000);
      }
    }).catch(err => {
      console.error('Failed to copy URL: ', err);
    });
  }
};

window.CloudTechMain = window.MimrotMain;

document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle Button Event
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      MimrotMain.toggleTheme();
    });
  }

  // Search Modal Controls
  const searchTrigger = document.getElementById('search-modal-trigger');
  const searchModal = document.getElementById('search-modal');
  const searchClose = document.getElementById('search-modal-close');

  if (searchTrigger && searchModal) {
    searchTrigger.addEventListener('click', () => {
      searchModal.style.display = 'flex';
      const input = searchModal.querySelector('input[type="search"]');
      if (input) input.focus();
    });
  }

  if (searchClose && searchModal) {
    searchClose.addEventListener('click', () => {
      searchModal.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (searchModal && e.target === searchModal) {
      searchModal.style.display = 'none';
    }
  });

  // Safe Comment Reply Controls
  const parentIdInput = document.getElementById('comment-parent-id');
  const replyTitleText = document.getElementById('reply-title-text');
  const cancelReplyLink = document.getElementById('cancel-comment-reply-link');

  document.querySelectorAll('.comment-reply-link[data-reply-id]').forEach((link) => {
    link.addEventListener('click', () => {
      const replyId = link.getAttribute('data-reply-id') || '';
      const replyAuthor = link.getAttribute('data-reply-author') || '';
      if (parentIdInput) parentIdInput.value = replyId;
      if (replyTitleText) replyTitleText.textContent = `LEAVE A REPLY TO ${replyAuthor.toUpperCase()}`;
      if (cancelReplyLink) cancelReplyLink.style.display = 'inline-block';
    });
  });

  if (cancelReplyLink) {
    cancelReplyLink.addEventListener('click', (e) => {
      e.preventDefault();
      if (parentIdInput) parentIdInput.value = '';
      if (replyTitleText) replyTitleText.textContent = 'LEAVE A COMMENT';
      cancelReplyLink.style.display = 'none';
    });
  }
});
