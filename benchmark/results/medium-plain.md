# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 3.47 / 2.50 / 2.62; at the end: 2.74 / 3.00 / 2.93. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub edited wall | CPU | Peak MiB | Watch leaf | Watch hub | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 16.7 | 28.8 | 5.02 | 8.59 | 5.19 | 9.17 | 19.4 | 35.1 | 475 | 1.80 | 15.2 | — | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | 18.0 | 30.7 | 5.28 | 9.51 | 5.27 | 9.18 | 20.2 | 37.3 | 476 | 1.63 | 14.5 | — | reference |
| medium | plain | Bloodmoon | 2.02 | 2.04 | 2.08 | 2.11 | 1.96 | 1.97 | 2.21 | 2.23 | 114 | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.7 | 0.98 | 2.27 | 0.36 | 0.70 | 0.35 | 0.81 | 1.06 | 2.22 | 112 | 0.32 | 0.90 | — | 563 identical, 33 different (33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 813cbecb263bcee0b252fe1afe0ac18506cc1ea3, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:49:50.936Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594. Leaf edited: `server/components/generated.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 153 files and in all by 533.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 16.7 (16.5–17.7) | 28.8 (27.8–31.1) | 475 (473–478) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.02 (4.43–6.50) | 8.59 (7.43–10.2) | 333 (328–339) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.19 (4.70–6.37) | 9.17 (8.12–11.0) | 338 (334–343) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 19.4 (17.0–24.0) | 35.1 (29.7–44.8) | 467 (462–473) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 18.0 (16.5–18.1) | 30.7 (28.6–33.0) | 476 (472–488) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 5.28 (4.51–5.30) | 9.51 (7.91–9.90) | 333 (327–336) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 5.27 (5.01–5.83) | 9.18 (8.84–10.9) | 337 (333–340) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 20.2 (18.5–21.0) | 37.3 (31.8–39.6) | 463 (448–481) | reference |
| Bloodmoon | Full build | 2.02 (1.93–2.12) | 2.04 (1.95–2.14) | 114 (114–117) | 596 identical, 0 different, 0 missing |
| Bloodmoon | No change | 2.08 (1.82–2.17) | 2.11 (1.84–2.19) | 116 (115–119) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.96 (1.87–2.20) | 1.97 (1.89–2.23) | 117 (116–119) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 2.21 (2.10–2.56) | 2.23 (2.13–2.60) | 115 (114–119) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 0.98 (0.79–1.21) | 2.27 (1.96–3.02) | 112 (111–113) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.36 (0.31–0.54) | 0.70 (0.62–1.15) | 66 (62–67) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.35 (0.28–0.98) | 0.81 (0.57–2.50) | 69 (68–70) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub edited | 1.06 (0.86–2.28) | 2.22 (1.88–5.86) | 111 (110–112) | 563 identical, 33 different (33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.80 (1.35–3.06) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 15.2 (13.0–19.2) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.63 (1.42–2.45) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 14.5 (12.4–18.6) |  |
| rbxts-rs 0.1.7 | leaf | 0.32 (0.26–0.48) |  |
| rbxts-rs 0.1.7 | hub | 0.90 (0.83–1.62) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

