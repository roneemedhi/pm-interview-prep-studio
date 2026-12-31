# Changelog

All notable changes to PM Interview Prep Studio are documented here.

## [1.1.0] - 2026-12-31
- Removed the Three.js CDN spotlight scene: interview practice is a question list, filter and timer, so interactive 3D is not needed and the CDN broke the CSP. Replaced with a flat round-type picker that filters the practice set.
- Inline CSS and JavaScript moved to src/styles.css and src/app.js, external pre-paint theme.js (legacy pmips-theme choice still honoured), WCAG AA text in both themes.
- CSP in _headers with external scripts only. Self-scores and timer seconds clamped through 0 to 1,000,000 then their real ranges, stored scores repaired.


## [Unreleased]
- Repository standardisation: documentation, community files, CI and smoke tests.
