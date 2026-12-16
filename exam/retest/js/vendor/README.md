# Vendored MathML to OMML converter

- Package: `mathml2omml`
- Version: `0.5.0`
- Upstream: https://github.com/fiduswriter/mathml2omml
- Upstream source commit: `0ddeb8b59ff1a97796b25d8f682dfb410febde1d`
- npm artifact: `mathml2omml@0.5.0`, `dist/index.cjs.js`
- License: GNU LGPL v3 or later; full text is in `MATHML2OMML-LICENSE.txt`. The upstream parser/stringifier is adapted from `html-parse-stringify` at commit `ce46022f537ef9b050fac592f9fcc30bf838e5ba`; its MIT notice is in `HTML-PARSE-STRINGIFY-MIT-LICENSE.txt`.
- Browser bundle: `mathml2omml-0.5.0.js`; the small wrapper exposes the upstream `mml2omml` export as `RetestMathMLToOMML`.

The upstream converter is kept as a separate script so it can be replaced independently of the retest exporter. No content is sent to upstream or any other service.

已刪除參考網址註解，程式邏輯未改。
