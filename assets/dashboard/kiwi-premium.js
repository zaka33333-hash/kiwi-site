/* ═══════════════════════════════════════════════════════════════════════
   KIWI · PREMIUM BRAND OVERLAY (sidebar icon injector)
   ─────────────────────────────────────────────────────────────────────
   Replaces the generic stroke-SVGs in the sidebar with Moroccan PNG
   icons from /assets/icons/ . Mapping is by data-nav / data-action
   so it stays decoupled from order or markup tweaks.

   Black PNGs are recolored to mint via CSS filter chain in
   kiwi-premium.css (.nav-ico).
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // Map data-nav → icon filename in /assets/icons/
  const NAV_ICONS = {
    accueil:      'kasbah.png',           // home / restaurant building
    transactions: 'tap-to-pay.png',       // contactless flow
    terminaux:    'terminal-hand.png',    // POS in hand
    reglements:   'dirham-bill.png',      // payouts in MAD
    conformite:   'vault.png',            // compliance / safe
    equipe:       'person.png',           // team
    payroll:      'clock.png',            // shifts / time
    reservations: 'storefront.png',       // bookings
    tables:       'restaurant-table.png', // table service
    menu:         'plate.png',            // menu
    kds:          'lightning.png',        // kitchen display, real-time
    stock:        'souk-basket.png',      // inventory, market basket
  };

  // Map data-action → icon filename
  const ACTION_ICONS = {
    'kiwi-compte':  'vault.png',
    'capital':      'briefcase.png',
    'loyalty':      'star.png',
    'payment-link': 'handshake.png',
  };

  function init() {
    const links = document.querySelectorAll('.sidebar nav a');
    links.forEach((a) => {
      const key = a.dataset.nav || a.dataset.action;
      const icon = NAV_ICONS[key] || ACTION_ICONS[key];
      if (!icon) return;
      const svg = a.querySelector(':scope > svg');
      if (!svg) return;
      const img = new Image(18, 18);
      img.src = 'assets/icons/' + icon;
      img.alt = '';
      img.className = 'nav-ico';
      img.decoding = 'async';
      img.loading = 'eager';
      svg.replaceWith(img);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
