# Benchmark results, 2026-12-24

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other work runs on the same machine, so times move with its load.

Load average at the start: 6.52 / 10.03 / 10.45; at the end: 6.92 / 12.77 / 14.49. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 3 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range. The warm-ups, each scenario (its rounds, interleaved) and each watcher ran while the machine's queue held back every other build; work outside the queue could still run.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Leaf edited wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | — | — | — | — | — | — | — | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | reference |
| medium | plain | Bloodmoon | 0.44 | 0.46 | — | 0.36 | — | — | 0.4% | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.7 | 0.64 | 1.69 | — | 0.51 | — | — | 0.3% | 563 identical, 33 different (33 jsx-order), 0 missing |
| large | plain | roblox-ts 3.0.0-dev-d850993 | — | — | — | — | — | — | — | reference |
| large | plain | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | reference |
| large | plain | Bloodmoon | 1.09 | 1.14 | — | 1.02 | — | — | 1.9% | 2403 identical, 0 different, 0 missing |
| large | plain | rbxts-rs 0.1.7 | 0.99 | 2.22 | — | 0.46 | — | — | 1.1% | 2270 identical, 133 different (133 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit f0aed939f435c3f22653b3d8353405c1f113064c, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T19:21:13.000Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594. Leaf edited: `server/components/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 533.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | not timed | — | — | reference |
| Bloodmoon | Leaf edited | 0.44 (0.43–0.55) | 0.46 (0.44–0.57) | 91 (88–92) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.64 (0.36–0.85) | 1.69 (0.68–1.73) | 70 (63–71) | 563 identical, 33 different (33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| Bloodmoon | none, for 30 s | — | 0.11 s of CPU: 0.4% of one core |
| Bloodmoon | leaf | 0.36 (0.30–0.37) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.08 s of CPU: 0.3% of one core |
| rbxts-rs 0.1.7 | leaf | 0.51 (0.46–1.91) |  |

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

## Size: large

Source files: plain 2401. Leaf edited: `client/controllers/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2340.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | not timed | — | — | reference |
| Bloodmoon | Leaf edited | 1.09 (0.99–2.24) | 1.14 (0.99–1.50) | 133 (130–133) | 2403 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.99 (0.94–2.50) | 2.22 (1.86–4.59) | 132 (130–133) | 2270 identical, 133 different (133 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| Bloodmoon | none, for 30 s | — | 0.57 s of CPU: 1.9% of one core |
| Bloodmoon | leaf | 1.02 (0.81–2.28) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.33 s of CPU: 1.1% of one core |
| rbxts-rs 0.1.7 | leaf | 0.46 (0.37–0.69) |  |

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, `out/client/ui/codex/biomes/copperdowns/hooded-harrier-card.luau`, …

