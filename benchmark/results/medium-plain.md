# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 1.30 / 2.09 / 2.60; at the end: 0.91 / 1.71 / 2.31. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub edited wall | CPU | Peak MiB | Watch leaf | Watch hub | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 20.3 | 36.8 | 5.47 | 10.1 | 5.99 | 10.7 | 20.4 | 36.1 | 477 | 1.65 | 14.0 | 10.2% | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | 20.7 | 38.3 | 5.68 | 10.3 | 6.26 | 11.6 | 19.7 | 34.4 | 480 | 1.33 | 14.6 | 9.2% | reference |
| medium | plain | Bloodmoon | 1.72 | 3.67 | 0.04 | 0.06 | 1.25 | 2.31 | 1.27 | 2.09 | 140 | 1.26 | 1.27 | 4.5% | 596 identical, 0 different, 0 missing |
| medium | plain | Bloodmoon --cores 1 | 1.60 | 1.62 | — | — | — | — | — | — | 111 | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.7 | 1.60 | 4.71 | 0.34 | 0.77 | 0.39 | 0.77 | 1.11 | 2.72 | 111 | 0.42 | 0.86 | 0.6% | 563 identical, 33 different (33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit ad5cd5a4bcd321708cc3d79bdaa5fa6f0cc56221, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T07:11:14.336Z |
| Bloodmoon --cores 1 | commit ad5cd5a4bcd321708cc3d79bdaa5fa6f0cc56221, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T07:11:14.336Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594. Leaf edited: `server/components/generated.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 153 files and in all by 533.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 20.3 (19.2–27.4) | 36.8 (33.8–48.5) | 477 (473–521) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.47 (5.01–6.56) | 10.1 (8.98–12.8) | 338 (335–348) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.99 (5.76–7.48) | 10.7 (10.2–13.4) | 339 (336–349) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 20.4 (19.6–21.3) | 36.1 (34.3–38.2) | 470 (462–477) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 20.7 (20.5–22.1) | 38.3 (36.4–39.1) | 480 (473–486) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 5.68 (5.26–6.00) | 10.3 (9.24–10.8) | 336 (332–344) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 6.26 (5.75–6.69) | 11.6 (10.3–12.0) | 341 (333–345) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 19.7 (18.5–22.9) | 34.4 (33.7–43.6) | 466 (454–474) | reference |
| Bloodmoon | Full build | 1.72 (1.39–3.23) | 3.67 (2.54–4.59) | 140 (140–141) | 596 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.04 (0.04–0.12) | 0.06 (0.05–0.12) | 9 (9–10) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.25 (1.03–2.93) | 2.31 (1.80–5.43) | 141 (140–142) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 1.27 (1.06–2.56) | 2.09 (1.86–6.18) | 140 (140–145) | 596 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 1.60 (1.46–1.74) | 1.62 (1.52–1.76) | 111 (109–113) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 1.60 (0.91–3.69) | 4.71 (2.37–7.99) | 111 (111–112) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.34 (0.28–0.46) | 0.77 (0.57–0.87) | 66 (65–68) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.39 (0.33–0.57) | 0.77 (0.64–1.52) | 70 (69–71) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub edited | 1.11 (0.97–1.46) | 2.72 (2.18–2.90) | 110 (105–111) | 563 identical, 33 different (33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 3.08 s of CPU: 10.2% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.65 (1.22–2.05) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 14.0 (12.1–18.6) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 2.78 s of CPU: 9.2% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.33 (1.15–3.08) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 14.6 (12.0–15.4) |  |
| Bloodmoon | none, for 30 s | — | 1.36 s of CPU: 4.5% of one core |
| Bloodmoon | leaf | 1.26 (1.20–1.56) |  |
| Bloodmoon | hub | 1.27 (1.05–1.74) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.17 s of CPU: 0.6% of one core |
| rbxts-rs 0.1.7 | leaf | 0.42 (0.28–0.53) |  |
| rbxts-rs 0.1.7 | hub | 0.86 (0.74–1.69) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

