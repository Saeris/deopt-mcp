---
"deoptkit": patch
---

The `deoptkit/vitest` preset resolves bench findings to their original source positions again under Vitest 5.1.1, which stopped inlining source maps into the code its workers run. The teardown now writes each log's source maps beside it as `<log>.sourcemaps.json`; `parseLog` reads that file, so `findings.json`, `load_manifest` and `deoptkit ci --manifest` all resolve as before. Vitest 5.0.x keeps working through the inline maps it still emits. Also moves the toolchain to `@saeris/configs` 1.7, Vite+ 1.8 and Yarn 4.19; the other source changes are lint fixes with no behaviour change.
