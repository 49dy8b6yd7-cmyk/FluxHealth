/**
 * Flux Health core: privacy scanner (generic). Flags content that should not be published.
 * Caller may supply a private denylist at runtime (e.g. real names); it is never stored in source.
 */
(function (g) {
  'use strict';
  var P = g.FluxPrivacy = g.FluxPrivacy || {};
  var RULES = [
    { id: 'email', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g },
    { id: 'phone', re: /(?:\+?\d{1,2}[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}/g },
    { id: 'backup-filename', re: /FLUX-HEALTH-BACKUP-[A-Z0-9._-]+\.json/gi },
    { id: 'drive-id', re: /\b1[A-Za-z0-9_-]{32}\b/g }
  ];
  P.scan = function (text, denylist) {
    var hits = [], t = String(text == null ? '' : text);
    RULES.forEach(function (r) {
      var m = t.match(r.re);
      if (m) hits.push({ rule: r.id, count: m.length, sample: m[0] });
    });
    (denylist || []).forEach(function (w) {
      if (!w) return;
      var i = t.toLowerCase().indexOf(String(w).toLowerCase());
      if (i > -1) hits.push({ rule: 'denylist', count: 1, sample: '[redacted]' });
    });
    return hits;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
