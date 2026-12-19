/**
 * Flux Health — peptide pure helpers (Phase 5 extract; Phase 14: per-compound rules from FluxConfig)
 * Progressive: does not override monolith definitions when already present.
 * Compound-specific behavior (default route, max sprays/day, IU per spray) is data, supplied through
 * FluxConfig.compoundRules (imported settings), not hard-coded here.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com; Phase 14 refactor: Perplexity
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};
  var H = global.FluxPeptides.helpers = global.FluxPeptides.helpers || {};

  function ruleFor(p) {
    try { return (global.FluxConfig && global.FluxConfig.ruleFor(p)) || null; } catch (e) { return null; }
  }

  if (typeof global.fluxIuMcgFactor !== 'function') {
    global.fluxIuMcgFactor = function (p) {
      var f = Number(p && p.iuMcgFactor);
      if (f > 0) return f;
      var r = ruleFor(p);
      if (r && Number(r.iuMcgFactor) > 0) return Number(r.iuMcgFactor);
      return 1.68; /* WHO 4th International Standard: 1 IU ~ 1.68 mcg */
    };
  }
  H.fluxIuMcgFactor = global.fluxIuMcgFactor;

  if (typeof global.pepUnitsToMcg !== 'function') {
    global.pepUnitsToMcg = function (amt, p) {
      amt = Number(amt) || 0; if (!(amt > 0) || !p) return null;
      var c = global.fluxConcMgPerMl(p); if (!(c > 0)) return null;
      /* U-100: 1 unit = 0.01 mL -> mcg = units * 0.01 * mg/mL * 1000 */
      return amt * 10 * c;
    };
  }
  H.pepUnitsToMcg = global.pepUnitsToMcg;

  if (typeof global.fluxIsNasalProfile !== 'function') {
    global.fluxIsNasalProfile = function (p) {
      if (!p) return false;
      var r = String(p.route || '').toLowerCase();
      var mode = String(p.scheduleMode || p.dosingMode || '').toLowerCase();
      var unit = String(p.unit || '').toLowerCase();
      var asNeeded = (mode === 'as_needed' || mode === 'as-needed' || mode === 'prn' || mode === 'flexible');
      var rule = ruleFor(p);
      /* Rule says: default SubQ; nasal only when explicitly as-needed + nasal. */
      if (rule && String(rule.defaultRoute || '').toLowerCase() === 'subq') {
        return !!(asNeeded && (p.nasalFlexible === true || r.indexOf('nasal') >= 0 || unit.indexOf('spray') >= 0));
      }
      if (r.indexOf('subq') >= 0 || r.indexOf('subcutaneous') >= 0 || r === 'sc' || r.indexOf('im') === 0 || r.indexOf('oral') >= 0) return false;
      if (r.indexOf('nasal') >= 0 || r.indexOf('intranasal') >= 0) return true;
      if (unit.indexOf('spray') >= 0) return true;
      if (mode === 'as_needed' && (unit === 'mcg' || unit === 'iu' || unit === 'sprays')) return true;
      return false;
    };
  }
  H.fluxIsNasalProfile = global.fluxIsNasalProfile;

  if (typeof global.fluxMcgPerSpray !== 'function') {
    global.fluxMcgPerSpray = function (p) {
      var mps = Number(p && p.mcgPerSpray);
      if (mps > 0) return mps;
      var rule = ruleFor(p);
      if (rule && Number(rule.iuPerSpray) > 0) {
        var iuPer = Number(p && p.iuPerSpray);
        if (!(iuPer > 0)) iuPer = Number(rule.iuPerSpray);
        return iuPer * global.fluxIuMcgFactor(p);
      }
      return 100; /* default actuator assumption for other nasal peptides */
    };
  }
  H.fluxMcgPerSpray = global.fluxMcgPerSpray;

  if (typeof global.fluxToMcg !== 'function') {
    global.fluxToMcg = function (amt, unit, p) {
      var n = Number(amt) || 0, ul = String(unit || '').toLowerCase().replace(/\s+/g, '');
      if (!(n > 0)) return 0;
      if (ul === 'mcg' || ul === '\u00b5g' || ul === 'ug') return n;
      if (ul === 'mg') return n * 1000;
      if (ul === 'iu' || ul === 'ius') return n * global.fluxIuMcgFactor(p);
      if (ul === 'spray' || ul === 'sprays') return n * global.fluxMcgPerSpray(p);
      if (ul.indexOf('unit') === 0 || ul === 'u') {
        try { var m = global.pepUnitsToMcg(n, p); if (m != null && m > 0) return m; } catch (e) {}
      }
      return 0;
    };
  }
  H.fluxToMcg = global.fluxToMcg;

  if (typeof global.fluxNasalMaxUses !== 'function') {
    global.fluxNasalMaxUses = function (p) {
      var rule = ruleFor(p);
      if (rule && Number(rule.maxUses) > 0) return Number(rule.maxUses);
      var m = Number(p && p.maxSpraysPerDay || p && p.asNeededMax || p && p.maxUsesPerDay || p && p.dailyTargetSprays);
      if (m > 0) return m;
      return 3;
    };
  }
  H.fluxNasalMaxUses = global.fluxNasalMaxUses;

  if (typeof global.pepBasePeptideName !== 'function') {
    global.pepBasePeptideName = function (p) {
      var n = String((p && p.name) || '');
      n = n.replace(/\s*[\u00b7\u2022]\s*Cycle\s*\d+.*$/i, '');
      n = n.replace(/\s*Cycle\s*\d+.*$/i, '');
      n = n.replace(/\s*\(\d+mg\/\d+mg(?:\/\d+mg)?\)/i, function (m) {
        var a = m.match(/(\d+)mg/i); return a ? (' (' + a[1] + 'mg)') : m;
      });
      n = n.trim();
      /* Public compound-name abbreviations for history / cost rows (not personal data). */
      if (/cjc/i.test(n) && /ipa/i.test(n)) return 'CJC/IPA';
      if (/^cjc-?1295/i.test(n) || /^mod\s*grf/i.test(n)) return 'CJC/IPA';
      if (/^ipamorelin/i.test(n)) return 'CJC/IPA';
      if (/^mots-?c/i.test(n)) return 'MOTS-c';
      if (/^nad\+/i.test(n) || /^nad\b/i.test(n)) return 'NAD+';
      if (/^pe-?22-?28/i.test(n)) return 'PE-22-28';
      if (/^pt-?141/i.test(n)) return 'PT-141';
      if (/^ss-?31/i.test(n) || /^elamipretide/i.test(n)) return 'SS-31';
      if (/^retatrutide/i.test(n)) return 'Retatrutide';
      if (/^tesamorelin/i.test(n)) return 'Tesamorelin';
      if (/^oxytocin/i.test(n)) return 'Oxytocin';
      if (/^selank/i.test(n)) return 'Selank';
      if (/^semax/i.test(n)) return 'Semax';
      if (/^bpc/i.test(n)) return 'BPC-157';
      if (/^tb-?500/i.test(n) || /^tb500/i.test(n)) return 'TB-500';
      if (/^ghk/i.test(n)) return 'GHK-Cu';
      if (/^kisspeptin/i.test(n)) return 'Kisspeptin';
      if (/^klow/i.test(n)) return 'KLOW';
      if (/^adamax/i.test(n)) return 'Adamax';
      return n || String((p && p.id) || 'Peptide');
    };
  }
  H.pepBasePeptideName = global.pepBasePeptideName;
})(typeof window !== 'undefined' ? window : globalThis);
