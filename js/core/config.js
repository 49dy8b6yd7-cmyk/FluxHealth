/**
 * Flux Health core config (generic). Holds runtime settings that must not be hard-coded in source.
 * Personal values (time zone, perpetual items) come from imported backups or the user, never from this file.
 */
(function (g) {
  'use strict';
  var C = g.FluxConfig = g.FluxConfig || {};
  var s = { timeZone: null, perpetualIds: [] };
  C.get = function (k) { return s[k]; };
  C.set = function (k, v) {
    if (!Object.prototype.hasOwnProperty.call(s, k)) throw new Error('unknown config key: ' + k);
    s[k] = v;
  };
  C.timeZone = function () {
    if (s.timeZone) return s.timeZone;
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; }
  };
  C.isPerpetual = function (id) { return s.perpetualIds.indexOf(String(id)) > -1; };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
