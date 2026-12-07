#!/bin/sh
# Cloud Range build: fill SEC() placeholders, inject RangeKit + content, run the checker.
set -e
cd "$(dirname "$0")/.."
python3 source/build-sec.py
python3 source/rangekit/rk-inject.py index.html source/rangekit/rk-base.js source/rk-clf1.js source/rk-clf2.js source/rk-clfx.js source/rk-build-cloud.js
node source/rangekit/rk-check.js index.html
