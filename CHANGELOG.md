# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.7] - Unreleased

### Security

- Raised the `js-yaml` overrides to `^3.15.3` and `^4.3.3` (GHSA-2xrw-5p2q-h55j, high).
- Raised the `glob` override to `^15.0.10` (GHSA-ph72-6qx5-m2gq, GHSA-c2rc-mfgr-7g6v, GHSA-hp5p-9wvv-f553); the lockfile moves from 14.0.7 to 15.0.10.
- Raised the `minimatch` override to `^11.0.22` (GHSA-x3pc-7mcg-p4r2, GHSA-49wm-jrhm-7jr8, GHSA-2mvf-44v5-7m6v); the lockfile moves from 11.0.10 to 11.0.22.
- Added `semver` overrides at `^6.3.2` and `^7.8.6` (GHSA-rfgr-cjwv-66j6).
- Still open: GHSA-p9q2-3w37-w9wr and GHSA-69rp-mmxg-f33g (fixed in `minimatch` 11.0.25) and GHSA-w4g8-mp59-hhc3 (fixed in `glob` 15.0.14). Those versions are less than seven days old. All of these packages are development tools and are not installed with pm2md.

### Changed

- The lockfile loses `lru-cache` 11 and `minipass`, which `path-scurry` 4 no longer needs.

## [0.0.6] - Unreleased

### Added

- A manual page, `man pm2md`, which npm installs with the package. A test compares its options with `--help` and its version with `package.json`; `make man` installs the package into an empty folder and fails if the page is missing or man has a warning about it. CI runs it.

## [0.0.5] - Unreleased

### Security

- Raised the `cross-spawn` override to `^7.1.1` (GHSA-m6qr-m48x-3xhh, GHSA-ghv9-86vm-4v8m, GHSA-w3gc-668g-rf8f); the lockfile moves from 7.0.6 to 7.1.2.
- Added a `terser` override at `^5.51.3` (GHSA-6jpm-p5cq-9q44); the lockfile moves from 5.50.0 to 5.51.4.
- Added a `minimatch` override at `^11.0.8` for 7.x to 11.x (GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4); the lockfile moves 9.0.9 and 10.2.6 to 11.0.10. The old 9.x override is folded into it.
- Replaced the `glob` 10.x override with one at `^14.0.6` for 7.x to 14.x (GHSA-c6wh-w8c3-cv3g and the AbortSignal advisory fixed in 13.0.7); the lockfile moves 7.2.3 and 10.5.0 to 14.0.7.
- Added a `test-exclude` override at `^7.0.2`: 6.x promisifies the glob 7 callback API, which glob 14 no longer has, so coverage instrumentation failed to load.

### Changed

- Recorded the approval of `@isaacs/nonrecursive-glob-match`, the one new package `minimatch` 11 brings, in `DEPENDENCIES.md`. The relock removes 10 packages, among them `inflight`, `jackspeak` and `foreground-child`, and the lockfile shrinks from 926 to 910 entries.

## [0.0.4] - 2026-11-19

### Added

- Converted repository into a `pnpm` workspace monorepo with `@sebastienrousseau/pm2md-core` and `@sebastienrousseau/pm2md` in lockstep `0.0.4` versioning.
- Added canonical `ApiDocument` Intermediate Representation (`packages/pm2md-core/src/ir/types.ts`), `parsePostmanToIR`, and `renderMarkdownFromIR`.
- Added Swagger 2.0 and OpenAPI 3.0/3.1 parsers (`parseOpenApiToIR`) with YAML support (`yaml`), cycle-safe `$ref` resolution (`dereferenceObject`), and automatic schema example synthesis.
- Added format auto-detection (`detectSpecFormat`, `parseToIR`, `convertSpecToMarkdown`) and `--format <auto|postman|swagger|openapi>` CLI flag.
- Added `llms.txt` and `llms-full.txt` renderers (`renderLlmsTxt`, `renderLlmsFullTxt`, `convertSpecToLlmsTxt`) and `--llms-txt` / `--llms-full` CLI flags.
- Added default-on secret redaction (`redactValue`) for sensitive auth/header values while preserving `{{variable}}` placeholders (`--no-redact` opt-out).
- Added CLI flags (`--output`, `--stdout`, `--toc`, `--no-redact`, `--no-footer`, `--quiet`, `--version`, `--help`) using built-in `node:util` `parseArgs`.
- Added support for `urlencoded`, `graphql`, and `file` request bodies, path variables (`url.variable`), all Postman auth types, multiple response examples, Markdown table-cell escaping, dynamic code-fence sizing, and folder heading depth clamping.

### Changed

- Eliminated legacy runtime `dependencies` (`minimist`, `typescript`, `prettier`, `nodemon`, `rimraf`, `ts-node`, `jsmin`, `filesizes`), keeping only `yaml` in `pm2md-core`.
- Fixed `readRequestOptions` to emit a single `### Headers` table instead of repeating headings per header.
- Fixed `writeFile` to write relative to the target/input path instead of hardcoding `./dist`, and set non-zero exit codes on CLI errors.
- Updated `@types/node` to `^22.0.0`, rewrote unit/integration tests, and aligned `README.md` documentation and license references.

## [0.0.3] - 2026-10-13

### Added

- Added `src/typings/types.ts` type definitions and `src/util/index.ts` re-exports.
- Added comprehensive CI workflow for GitHub Actions testing across Node matrix.
- Added CITATION.cff and SECURITY.md canonical documentation.

### Changed

- Updated dependency security overrides in `pnpm-workspace.yaml` addressing 20 transitive vulnerabilities.
- Modernized build and test scripts in `package.json` removing deprecated tool wrappers.
- Enforced defensive parameter guards in `readMethods` and `writeFile`.

## [0.0.2] - 2023-08-25

### Changed

- Dual-licensed under Apache-2.0 OR MIT.
- Updated documentation and dependencies.

## [0.0.1] - 2022-07-25

### Added

- Initial release of PM2MD Postman to Markdown documentation generator.
