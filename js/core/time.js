/** Flux Health core time helpers (generic, 12-hour display, configurable zone). */
(function (g) {
  'use strict';
  var T = g.FluxTime = g.FluxTime || {};
  function zone(tz) { return tz || (g.FluxConfig && g.FluxConfig.timeZone()) || 'UTC'; }
  T.todayIn = function (tz, now) {
    return (now || new Date()).toLocaleDateString('en-CA', { timeZone: zone(tz) });
  };
  T.parseHM = function (s) {
    var m = /^(\d{1,2}):(\d{2})/.exec(String(s == null ? '' : s));
    if (!m) return null;
    var h = +m[1], mi = +m[2];
    return h > 23 || mi > 59 ? null : h * 60 + mi;
  };
  T.format12h = function (min) {
    if (min == null || isNaN(min)) return '';
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h >= 12 ? 'PM' : 'AM');
  };
  T.minutesNow = function (tz, now) {
    var parts = (now || new Date()).toLocaleTimeString('en-GB', { timeZone: zone(tz), hour12: false }).split(':');
    return +parts[0] * 60 + +parts[1];
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
})(typeof window !== 'undefined' ? window : globalThis);
