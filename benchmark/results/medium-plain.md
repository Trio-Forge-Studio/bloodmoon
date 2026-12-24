# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.21 / 2.54 / 2.91; at the end: 1.31 / 2.07 / 2.62. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 24.6 | 44.8 | 5.91 | 11.7 | 6.30 | 11.6 | 19.6 | 34.9 | 21.4 | 37.8 | 488 | 1.41 | 12.6 | 12.3 | 12.5% | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | 21.0 | 36.6 | 5.45 | 10.2 | 6.99 | 13.3 | 19.7 | 34.2 | 19.5 | 34.6 | 482 | 1.98 | 13.5 | 12.3 | 11.2% | reference |
| medium | plain | Bloodmoon | 1.61 | 1.69 | 0.04 | 0.06 | 0.57 | 0.61 | 0.52 | 0.56 | 1.47 | 1.52 | 114 | 0.42 | 0.44 | 1.37 | 0.5% | 596 identical, 0 different, 0 missing |
| medium | plain | Bloodmoon --cores 1 | 1.76 | 1.81 | — | — | — | — | — | — | — | — | 113 | — | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.7 | 2.47 | 5.84 | 0.37 | 0.80 | 0.57 | 1.30 | 1.43 | 3.49 | 1.30 | 3.11 | 111 | 0.43 | 1.49 | 1.36 | 0.6% | 563 identical, 33 different (33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 8dc50a1cf8b9b8ac7381de7771a43e8029beaf83, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T11:44:12.130Z |
| Bloodmoon --cores 1 | commit 8dc50a1cf8b9b8ac7381de7771a43e8029beaf83, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T11:44:12.130Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594. Leaf edited: `server/components/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 533.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 24.6 (22.1–29.2) | 44.8 (39.5–54.4) | 488 (485–502) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.91 (5.39–7.84) | 11.7 (9.54–14.6) | 337 (331–341) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 6.30 (5.14–7.76) | 11.6 (8.97–14.1) | 342 (338–346) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 19.6 (19.0–21.1) | 34.9 (33.6–38.0) | 468 (463–489) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 21.4 (19.5–22.7) | 37.8 (34.4–41.6) | 471 (466–490) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 21.0 (20.2–23.5) | 36.6 (35.9–44.6) | 482 (467–493) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 5.45 (4.97–8.03) | 10.2 (9.07–14.0) | 334 (330–350) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 6.99 (6.34–7.53) | 13.3 (12.2–13.8) | 341 (338–354) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 19.7 (18.9–21.6) | 34.2 (33.7–40.6) | 471 (470–480) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 19.5 (18.8–20.4) | 34.6 (33.7–37.6) | 469 (462–480) | reference |
| Bloodmoon | Full build | 1.61 (1.60–1.80) | 1.69 (1.63–1.87) | 114 (112–115) | 596 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.04 (0.03–0.10) | 0.06 (0.05–0.14) | 9 (9–10) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 0.57 (0.52–0.58) | 0.61 (0.55–0.63) | 84 (82–85) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 0.52 (0.45–0.54) | 0.56 (0.47–0.59) | 84 (78–84) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub, type | 1.47 (1.36–1.88) | 1.52 (1.39–1.93) | 110 (109–111) | 596 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 1.76 (1.59–1.98) | 1.81 (1.61–2.13) | 113 (112–114) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 2.47 (1.19–3.39) | 5.84 (3.03–8.55) | 111 (111–111) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.37 (0.30–0.75) | 0.80 (0.59–1.87) | 66 (65–67) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.57 (0.45–1.11) | 1.30 (0.98–1.58) | 69 (64–69) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 1.43 (1.12–2.03) | 3.49 (2.59–4.95) | 110 (105–111) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, type | 1.30 (1.04–3.01) | 3.11 (2.24–7.55) | 111 (110–111) | 563 identical, 33 different (33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 3.76 s of CPU: 12.5% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.41 (1.29–2.63) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 12.6 (11.4–15.6) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, type | 12.3 (11.3–24.8) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 3.37 s of CPU: 11.2% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.98 (1.39–2.97) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 13.5 (12.6–16.8) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, type | 12.3 (11.0–21.6) |  |
| Bloodmoon | none, for 30 s | — | 0.14 s of CPU: 0.5% of one core |
| Bloodmoon | leaf | 0.42 (0.40–0.61) |  |
| Bloodmoon | hub, body | 0.44 (0.39–0.49) |  |
| Bloodmoon | hub, type | 1.37 (1.31–1.59) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.19 s of CPU: 0.6% of one core |
| rbxts-rs 0.1.7 | leaf | 0.43 (0.22–0.64) |  |
| rbxts-rs 0.1.7 | hub, body | 1.49 (0.74–2.23) |  |
| rbxts-rs 0.1.7 | hub, type | 1.36 (0.91–1.99) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

