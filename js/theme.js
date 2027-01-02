(function () {
  'use strict';

  var storageKey = 'theme';
  var root = document.documentElement;
  var theme;

  try {
    theme = localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark';
  } catch (error) {
    console.warn('Không thể đọc theme từ localStorage:', error);
    theme = 'dark';
  }

  root.setAttribute('data-theme', theme);

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;

    var toggle = target.closest('.theme-toggle, #theme-toggle');
    if (!toggle) return;

    theme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);

    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn('Không thể lưu theme vào localStorage:', error);
    }
  });
})();
