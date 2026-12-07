/* Cloud Range — RangeKit build table. AWS Cloud Practitioner (CLF-C02) rebuilt by official domain → task statement. */
(function () {
  var RK = window.RK, C = window.COURSE;
  RK.build({ track: 'aws', pfx: 'clf', unit: 'Domain',
    domains: [
      { d: 1, tier: 'a-f', name: 'Cloud Concepts', weight: 24, old: ['a01'], wrapLab: 'clf-d1-wrap', next: 'Domain 2 · Security and Compliance' },
      { d: 2, tier: 'a-f', name: 'Security and Compliance', weight: 30, old: ['a03'], wrapLab: 'clf-d2-wrap', next: 'Domain 3 · Cloud Technology and Services' },
      { d: 3, tier: 'a-f', name: 'Cloud Technology and Services', weight: 34, old: ['a02'], wrapLab: 'clf-d3-wrap', next: 'Domain 4 · Billing, Pricing, and Support' },
      { d: 4, tier: 'a-f', name: 'Billing, Pricing, and Support', weight: 12, old: ['a04'], wrapLab: 'clf-d4-wrap', next: 'the CLF-C02 exam simulation' }
    ] });
  // The old stages were not in exam-domain order (a02 services came before a03 security). Put the CLF domains in order 1 → 4.
  var S = C.stages, blk = S.filter(function (s) { return /^clf(o|dw)/.test(s.id); });
  if (blk.length) {
    var at = S.indexOf(blk[0]), order = blk.slice().sort(function (a, b) { return (a.dom - b.dom) || (blk.indexOf(a) - blk.indexOf(b)); });
    blk.forEach(function (s) { S.splice(S.indexOf(s), 1); });
    Array.prototype.splice.apply(S, [at, 0].concat(order));
  }
})();
