react-leaflet-dialog Changelog
=========================

## 3.1.0 (2026-12-16)

* Replace Babel, Jest, and Webpack with a Rollup build and Vitest unit tests.
* Build ESM and CJS bundles and modernize package metadata (`type`, `exports`, `main`/`module`, `files`, `sideEffects`).
* Breaking: remove the UMD bundles. Browser/CDN users should load the ESM bundle via an import map or an `+esm` CDN URL (see the standalone react-leaflet v5 example) instead of the `ReactLeafletDialog` global.
* Breaking: `leaflet-dialog` is now external in the published bundles instead of being bundled by webpack. It remains a runtime dependency; bundlers and CDN import maps resolve it (see the standalone react-leaflet v5 example).
* Inject the Leaflet.Dialog CSS at runtime in the bundles, preserving the previous webpack style-loader behavior.
* Replace the webpack-based Playwright fixture and GitHub Pages demo builds with esbuild scripts.
* Remove obsolete Babel, Webpack, and Jest configuration and the `lib` build.

## 3.0.1

* Prevent the GitHub Pages demo event log from triggering a repeated dialog update loop

## 3.0.0

* Add React 18/19 and React-Leaflet v4/v5 compatibility
* Replace legacy MapControl and withLeaflet APIs with useMap and forwardRef
* Use React DOM roots for React node content
* Modernize build, test, and peer dependencies
* Preserve React context for dialog children by rendering them through a portal
* Allow dialogs to render with no children or multiple React children


## 2.0.0 (2019-02-03)

* Update dependencies
* Update README
* Add example
* Add unit test
