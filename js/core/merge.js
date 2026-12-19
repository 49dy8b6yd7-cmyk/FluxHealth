/**
 * Flux Health core: merge records by stable identity (generic).
 * Union keeps every unique record, drops exact duplicates, and reports same-id conflicts
 * instead of silently overwriting. Profile separation: records are never re-attributed.
 */
(function (g) {
  'use strict';
  var M = g.FluxMerge = g.FluxMerge || {};
  function stable(o) {
    if (o === null || typeof o !== 'object') return JSON.stringify(o);
    if (Array.isArray(o)) return '[' + o.map(stable).join(',') + ']';
    return '{' + Object.keys(o).sort().map(function (k) { return JSON.stringify(k) + ':' + stable(o[k]); }).join(',') + '}';
  }
  M.stable = stable;
  M.unionById = function (a, b, idFn) {
    var id = idFn || function (r) { return r && r.id; };
    var seen = Object.create(null), out = [], dup = 0, conflicts = [], noId = 0;
    (a || []).concat(b || []).forEach(function (r) {
      var k = id(r);
      if (k == null) { out.push(r); noId++; return; }
      k = String(k);
      if (!(k in seen)) { seen[k] = r; out.push(r); return; }
      if (stable(seen[k]) === stable(r)) dup++;
      else conflicts.push({ id: k, kept: seen[k], other: r });
    });
    return { records: out, duplicates: dup, conflicts: conflicts, withoutId: noId };
  };
  M.partitionBy = function (records, field) {
    var out = Object.create(null);
    (records || []).forEach(function (r) {
      var k = String(r && r[field] != null ? r[field] : '_unassigned');
      (out[k] = out[k] || []).push(r);
    });
    return out;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
