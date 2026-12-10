/* Mirage legal config — the ONLY place to fill in the 5 pending corporate fields.
 * Edit the five values below; every element with a matching data-legal attribute
 * (terms.html, privacy.html, cookies.html, index.html #validation) is filled on load.
 * Anything still starting with "[PENDING:" is shown as a visible marker.
 * No cookies, no storage, no network requests. */
(function () {
  var LEGAL = {
    entity:       '[PENDING: legal entity name]',
    address:      '[PENDING: registered address]',
    jurisdiction: '[PENDING: jurisdiction / governing law]',
    email:        '[PENDING: contact/privacy email]',
    effective:    '[PENDING: effective date]'
  };
  function fill() {
    var nodes = document.querySelectorAll('[data-legal]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-legal');
      if (!Object.prototype.hasOwnProperty.call(LEGAL, k)) continue;
      nodes[i].textContent = LEGAL[k];
      if (LEGAL[k].indexOf('[PENDING:') !== 0) nodes[i].style.background = 'none';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
  window.MIRAGE_LEGAL = LEGAL;
})();
