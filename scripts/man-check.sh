#!/usr/bin/env bash
# SPDX-License-Identifier: Apache-2.0 OR MIT
#
# Fails unless npm installs the manual page of the packed package, man-db
# shows it without a warning, and npm takes it away again. Run
# `pnpm install` and `pnpm run build` first; it needs man from man-db (not
# the man of macOS).
#
# npm installs the unpacked tarball as a folder, which leaves out its
# dependencies: they have the same new version, which no registry has yet.
#
# Usage: scripts/man-check.sh
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../packages/pm2md"

case "$(man --version 2>/dev/null || true)" in
  man\ 2.*) ;;
  *) echo "man-check: this needs man-db 2" >&2; exit 1 ;;
esac

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
prefix="$work/prefix"
page="$prefix/share/man/man1/pm2md.1"

pnpm pack --pack-destination "$work" >/dev/null
tar -xzf "$work"/*.tgz -C "$work"
npm install --global --prefix "$prefix" --no-audit --no-fund --silent "$work/package"

[ -x "$prefix/bin/pm2md" ] || { echo "man-check: pm2md is not installed" >&2; exit 1; }
[ -f "$page" ] || { echo "man-check: pm2md has no manual page" >&2; exit 1; }
complaints=$(MANWIDTH=80 man --warnings -E UTF-8 -l -Tutf8 -Z "$page" 2>&1 >/dev/null)
[ -z "$complaints" ] || { echo "man-check: pm2md.1: $complaints" >&2; exit 1; }

npm uninstall --global --prefix "$prefix" --silent @sebastienrousseau/pm2md
[ ! -L "$page" ] || { echo "man-check: the page stays after npm uninstall" >&2; exit 1; }

echo "man-check: the manual page is installed, shown without a warning, and removed"
