/**
 * Flux Health — Active card purpose tags (Phase 9)
 * Pure helpers: filter, abbreviate, cap at 4 (Wolverine-style density).
 * Progressive: does not override monolith when already present.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};

  var ROUTE_RE = /^(subq|subcutaneous|im|iv|oral|nasal|sc)$/i;
  var SKIP_RE = /morning|night|bedtime|evening|^AS\s*NEEDED$|^PRN$|MITO\s*RESET/i;

  function abbreviate(tag, all) {
    var s = String(tag || '');
    if (/joint\s*\+\s*tendon\s*recovery/i.test(s)) return 'Joint/Tendon';
    if (/^tissue\s*repair$/i.test(s)) return 'Tissue';
    if (/^recovery$/i.test(s) && (all || []).some(function (x) { return /joint|tendon/i.test(String(x)); })) return null;
    if (/^cellular\s*energy$/i.test(s)) return 'Cellular';
    if (/^cognitive\s*support$/i.test(s)) return 'Cognitive';
    if (/^weight\s*loss$/i.test(s)) return 'Weight';
    if (/^fat\s*loss$/i.test(s)) return 'Fat Loss';
    if (/^fat\s*metabolism$/i.test(s)) return 'Fat Metab';
    if (/^liver\s*support$/i.test(s)) return 'Liver';
    if (/^lipotropic$/i.test(s)) return 'Lipotropic';
    if (/^gh\s*support$/i.test(s)) return 'GH';
    if (/^mito\s*support$/i.test(s)) return 'Mito';
    return s;
  }

  function normalizeList(tags) {
    var seen = {};
    var out = [];
    (tags || []).forEach(function (t) {
      var s = String(t || '').trim();
      if (!s) return;
      if (SKIP_RE.test(s)) return;
      if (ROUTE_RE.test(s.trim())) return;
      if (/evidence\s*based/i.test(s)) return;
      var short = abbreviate(s, tags);
      if (!short) return;
      var k = short.toLowerCase();
      if (seen[k]) return;
      seen[k] = 1;
      out.push(short);
    });
    if (out.length > 4) out = out.slice(0, 4);
    return out;
  }

  function purposeTags(p, opts) {
    opts = opts || {};
    var raw = [];
    try {
      if (typeof global.fluxAttrTags === 'function') {
        raw = global.fluxAttrTags(p) || [];
      } else if (p && Array.isArray(p.tags)) {
        raw = p.tags.slice();
      } else if (p && Array.isArray(p.purposeTags)) {
        raw = p.purposeTags.slice();
      }
    } catch (e) {
      raw = (p && p.tags) || [];
    }
    return normalizeList(raw);
  }

  global.FluxPeptides.tags = {
    normalizeList: normalizeList,
    purposeTags: purposeTags,
    abbreviate: abbreviate,
    maxChips: 4
  };
})(typeof window !== 'undefined' ? window : globalThis);
