/**
 * Flux Health — peptide pure helpers (Phase 5 extract)
 * Progressive: does not override monolith definitions when already present.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};
  var H = global.FluxPeptides.helpers = global.FluxPeptides.helpers || {};

  if (typeof global.fluxIuMcgFactor !== 'function') {
    global.fluxIuMcgFactor = function(p){
  var f=Number(p&&p.iuMcgFactor);
  if(f>0)return f;
  /* WHO 4th International Standard (dosagepeptide.com): 1 IU ≈ 1.68 mcg oxytocin */
  if(p&&/oxy/i.test(String(p.id||"")+String(p.name||"")))return 1.68;
  return 1.68;
};
  }
  H.fluxIuMcgFactor = global.fluxIuMcgFactor;

  if (typeof global.pepUnitsToMcg !== 'function') {
    global.pepUnitsToMcg = function(amt,p){
  amt=Number(amt)||0;if(!(amt>0)||!p)return null;
  var c=fluxConcMgPerMl(p);if(!(c>0))return null;
  /* U-100: 1 unit = 0.01 mL -> mcg = units * 0.01 * mg/mL * 1000 */
  return amt*10*c;
};
  }
  H.pepUnitsToMcg = global.pepUnitsToMcg;

  if (typeof global.fluxIsNasalProfile !== 'function') {
    global.fluxIsNasalProfile = function(p){
  if(!p)return false;
  var id=String(p.id||"");
  var nm=String(p.name||p.canonicalName||"");
  var r=String(p.route||"").toLowerCase();
  var mode=String(p.scheduleMode||p.dosingMode||"").toLowerCase();
  var unit=String(p.unit||"").toLowerCase();
  /* PASS #8 PERMANENT: Selank + Semax default SubQ. Nasal ONLY if explicit as_needed + nasal. */
  if(id==="pep-selank"||id==="pep-semax5"||/^selank\b/i.test(nm)||/^semax\b/i.test(nm)){
    if((mode==="as_needed"||mode==="as-needed"||mode==="prn"||mode==="flexible")&&(p.nasalFlexible===true||r.indexOf("nasal")>=0||unit.indexOf("spray")>=0))
      return true;
    return false;
  }
  if(r.indexOf("subq")>=0||r.indexOf("subcutaneous")>=0||r==="sc"||r.indexOf("im")===0||r.indexOf("oral")>=0)return false;
  if(r.indexOf("nasal")>=0||r.indexOf("intranasal")>=0)return true;
  if(unit.indexOf("spray")>=0)return true;
  if(mode==="as_needed"&&(unit==="mcg"||unit==="iu"||unit==="sprays"))return true;
  return false;
};
  }
  H.fluxIsNasalProfile = global.fluxIsNasalProfile;

  if (typeof global.fluxMcgPerSpray !== 'function') {
    global.fluxMcgPerSpray = function(p){
  var mps=Number(p&&p.mcgPerSpray);
  if(mps>0)return mps;
  /* Oxytocin research sprays (Kosfeld-style): 4 IU per puff × 1.68 mcg/IU ≈ 6.72 mcg/spray.
     24 IU study dose = 6 sprays (3 puffs/nostril). Override via profile.mcgPerSpray. */
  if(p&&/oxy/i.test(String(p.id||"")+String(p.name||""))){
    var iuPer=Number(p.iuPerSpray);
    if(!(iuPer>0)) iuPer=4;
    return iuPer*fluxIuMcgFactor(p);
  }
  return 100; /* default actuator assumption for other nasal peptides */
};
  }
  H.fluxMcgPerSpray = global.fluxMcgPerSpray;

  if (typeof global.fluxToMcg !== 'function') {
    global.fluxToMcg = function(amt,unit,p){
  var n=Number(amt)||0, ul=String(unit||"").toLowerCase().replace(/\s+/g,"");
  if(!(n>0))return 0;
  if(ul==="mcg"||ul==="µg"||ul==="ug")return n;
  if(ul==="mg")return n*1000;
  if(ul==="iu"||ul==="ius")return n*fluxIuMcgFactor(p);
  if(ul==="spray"||ul==="sprays")return n*fluxMcgPerSpray(p);
  /* units on nasal profile: treat via vial conc if present, else null */
  if(ul.indexOf("unit")===0||ul==="u"){
    try{ var m=pepUnitsToMcg(n,p); if(m!=null&&m>0)return m; }catch(e){}
  }
  return 0;
};
  }
  H.fluxToMcg = global.fluxToMcg;

  if (typeof global.fluxNasalMaxUses !== 'function') {
    global.fluxNasalMaxUses = function(p){
  /* Per-peptide protocol max sprays · 1 spray = 100 mcg */
  var id=String((p&&p.id)||"")+(p&&p.name||"");
  if(/oxy/i.test(id)) return 2;           /* max 48 IU/day ≈ 96 mcg → 2 sprays protocol freq */
  if(/selank/i.test(id)) return 9;        /* 900 mcg/day */
  if(/semax/i.test(id)) return 9;         /* 900 mcg/day */
  var m=Number(p&&p.maxSpraysPerDay||p&&p.asNeededMax||p&&p.maxUsesPerDay||p&&p.dailyTargetSprays);
  if(m>0)return m;
  return 3;
};
  }
  H.fluxNasalMaxUses = global.fluxNasalMaxUses;

  if (typeof global.pepBasePeptideName !== 'function') {
    global.pepBasePeptideName = function(p){
  var n=String((p&&p.name)||"");
  n=n.replace(/\s*[·•]\s*Cycle\s*\d+.*$/i,"");
  n=n.replace(/\s*Cycle\s*\d+.*$/i,"");
  n=n.replace(/\s*\(\d+mg\/\d+mg(?:\/\d+mg)?\)/i, function(m){
    var a=m.match(/(\d+)mg/i); return a?(" ("+a[1]+"mg)"):m;
  });
  n=n.trim();
  /* History / cost rows: short abbreviated names */
  if(/cjc/i.test(n)&&/ipa/i.test(n)) return "CJC/IPA";
  if(/^cjc-?1295/i.test(n)||/^mod\s*grf/i.test(n)) return "CJC/IPA";
  if(/^ipamorelin/i.test(n)) return "CJC/IPA";
  if(/^mots-?c/i.test(n)) return "MOTS-c";
  if(/^nad\+/i.test(n)||/^nad\b/i.test(n)) return "NAD+";
  if(/^pe-?22-?28/i.test(n)) return "PE-22-28";
  if(/^pt-?141/i.test(n)) return "PT-141";
  if(/^ss-?31/i.test(n)||/^elamipretide/i.test(n)) return "SS-31";
  if(/^retatrutide/i.test(n)) return "Retatrutide";
  if(/^tesamorelin/i.test(n)) return "Tesamorelin";
  if(/^oxytocin/i.test(n)) return "Oxytocin";
  if(/^selank/i.test(n)) return "Selank";
  if(/^semax/i.test(n)) return "Semax";
  if(/^bpc/i.test(n)) return "BPC-157";
  if(/^tb-?500/i.test(n)||/^tb500/i.test(n)) return "TB-500";
  if(/^ghk/i.test(n)) return "GHK-Cu";
  if(/^kisspeptin/i.test(n)) return "Kisspeptin";
  if(/^klow/i.test(n)) return "KLOW";
  if(/^adamax/i.test(n)) return "Adamax";
  return n||String((p&&p.id)||"Peptide");
};
  }
  H.pepBasePeptideName = global.pepBasePeptideName;
})(typeof window !== "undefined" ? window : globalThis);
