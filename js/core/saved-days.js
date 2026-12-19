/* Normalize explicit weekdays from a saved profile without changing storage. */
(function (g) {
  'use strict';
  function normalize(p) {
    if (!p || !['wfs','weekly','weekdays'].includes(p.scheduleMode)) return p;
    const list = [p.daysOfWeek, p.scheduleDays].find(x => Array.isArray(x) && x.length);
    if (!list) return p;
    const names = ['sun','mon','tue','wed','thu','fri','sat'];
    const days = list.map(x => typeof x === 'string'
      ? (/^[0-6]$/.test(x) ? Number(x) : names.indexOf(x.slice(0,3).toLowerCase())) : x);
    if (!days.every(x => Number.isInteger(x) && x >= 0 && x <= 6)) return p;
    const unique = Array.from(new Set(days));
    return Object.assign({}, p, { scheduleMode: 'weekdays', scheduleDays: unique,
      daysOfWeek: unique.slice(), __fluxHomeDaysOverride: true });
  }
  g.FluxSavedDays = normalize;
})(typeof window !== 'undefined' ? window : globalThis);
