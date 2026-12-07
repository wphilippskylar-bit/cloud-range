# Cloud Range build (RangeKit)

The page ships as one `index.html`; RangeKit content is injected into it.

```
cd cloud-range
sh source/build.sh     # fills SEC() placeholders, injects RangeKit + content, runs the checker — must print "✓ all checks passed"
node source/rangekit/rk-coverage.js index.html source/objectives/clf-c02-bullets.json   # must print 208/208
```

- `rk-clf1.src.js` / `rk-clf2.src.js` — AWS Certified Cloud Practitioner (CLF-C02), Domains 1–2 and 3–4, one RangeKit objective per
  official task statement (19). Edit the `.src.js`, never the generated `.js`. `SEC('a0N', [i])` pulls original lesson sections from
  `aws-sections.json`.
- `rk-clfx.js` — extra hand-written test questions so every objective has 15+.
- `rk-build-cloud.js` — the build table (track `aws`, prefix `clf`, tier `a-f`); it also re-sorts the CLF stages into domain order.
- AWS CLI labs are RangeKit terminal labs (simulated CloudShell with fixed outputs). The older `cloud` simulator labs are reused where they fit.
- Not yet rebuilt: SAA-C03 (a06–a12), the AWS Pro track, all Azure, AWS AI, Azure AI, Google Cloud and vendor-neutral AI tracks.
- Bump `CACHE` in `sw.js` on each deploy.
