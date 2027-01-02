(function () {
  'use strict';

  var openMenu = null;
  var openToggle = null;

  function closeDropdown() {
    if (!openMenu || !openToggle) return;
    openMenu.hidden = true;
    openToggle.setAttribute('aria-expanded', 'false');
    openMenu = null;
    openToggle = null;
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;

    var toggle = target.closest('[data-dropdown-toggle]');
    if (toggle) {
      var menu = document.getElementById(toggle.getAttribute('data-dropdown-toggle'));
      if (!menu) return;
      if (openMenu === menu) {
        closeDropdown();
        return;
      }
      closeDropdown();
      openMenu = menu;
      openToggle = toggle;
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      return;
    }

    if (openMenu && !target.closest('[data-dropdown-menu], [data-dropdown-toggle]')) {
      closeDropdown();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeDropdown();
  });
})();
