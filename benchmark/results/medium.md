# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.04 / 2.98 / 3.35; at the end: 3.19 / 2.95 / 3.25. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 7853659537a615804d1212c16fe02cda64d526f4, branch benchmark-game, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T00:52:09.972Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594, flamework-v1 583, flamework-v2 583. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 153 files and in all by 523.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 21.3 (18.1–21.4) | 37.9 (30.1–40.9) | 490 (473–494) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.16 (4.60–5.30) | 9.29 (7.85–9.55) | 336 (329–340) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.20 (4.98–5.86) | 9.02 (8.69–10.2) | 340 (335–340) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 18.8 (17.2–20.0) | 31.7 (30.0–36.5) | 465 (462–473) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 21.5 (17.7–23.1) | 39.7 (30.2–42.1) | 481 (472–496) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 5.06 (4.57–5.55) | 9.16 (7.94–10.2) | 333 (329–336) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 5.32 (4.82–6.18) | 9.44 (8.20–11.6) | 345 (342–351) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 17.9 (16.7–22.0) | 31.0 (29.5–39.4) | 468 (458–475) | reference |
| Bloodmoon | Full build | 8.80 (8.05–11.1) | 5.49 (5.18–6.58) | 160 (160–162) | 596 identical, 0 different, 0 missing |
| Bloodmoon | No change | 7.35 (6.70–7.94) | 4.79 (4.18–5.13) | 161 (160–162) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 8.07 (6.85–8.73) | 4.65 (4.48–5.29) | 161 (159–161) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 8.22 (7.22–12.2) | 5.15 (4.66–6.31) | 160 (160–162) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 1.00 (0.95–1.80) | 2.79 (2.46–4.74) | 112 (111–112) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.41 (0.28–0.73) | 0.86 (0.56–1.90) | 65 (64–67) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.39 (0.36–1.19) | 0.95 (0.72–3.10) | 69 (68–70) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub edited | 0.94 (0.87–1.01) | 2.12 (1.96–2.39) | 111 (110–112) | 563 identical, 33 different (33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.26 (1.17–2.26) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 13.5 (12.8–14.5) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.35 (1.24–2.55) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 12.1 (11.1–15.1) |  |
| rbxts-rs 0.1.7 | leaf | 0.27 (0.25–0.42) |  |
| rbxts-rs 0.1.7 | hub | 0.76 (0.72–1.10) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 33.1 (30.3–38.2) | 61.3 (54.9–71.5) | 792 (783–810) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 8.95 (7.54–11.9) | 15.7 (12.8–19.8) | 477 (463–481) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 9.04 (8.31–11.1) | 15.9 (14.6–20.6) | 492 (484–506) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 31.8 (29.9–32.1) | 57.8 (53.3–62.7) | 782 (773–794) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 33.3 (31.7–41.3) | 62.1 (57.9–75.7) | 797 (756–810) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 8.26 (7.61–9.72) | 13.8 (12.7–15.9) | 471 (465–484) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 9.83 (8.20–10.5) | 18.2 (14.6–18.5) | 492 (483–500) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 29.2 (28.3–31.3) | 54.6 (50.8–55.9) | 782 (737–798) | reference |
| Bloodmoon | Full build | not a time | — | — | **wrong**: 584 identical, 1 different, 0 missing |
| Bloodmoon | No change | not a time | — | — | **wrong**: 584 identical, 1 different, 0 missing |
| Bloodmoon | Leaf edited | not a time | — | — | **wrong**: 584 identical, 1 different, 0 missing |
| Bloodmoon | Hub edited | not a time | — | — | **wrong**: 584 identical, 1 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.57 (1.49–2.89) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 18.1 (17.2–20.5) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 2.06 (1.62–4.03) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 18.6 (17.4–22.8) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon: files that differ from roblox-ts 3.0.0-dev-d850993 in ways it does not document: `out/client/network.luau`

Bloodmoon in Lune: server started, client started.

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 32.4 (30.9–35.9) | 57.5 (55.0–65.4) | 802 (789–846) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 8.81 (8.22–9.92) | 15.2 (14.7–17.4) | 481 (466–490) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 9.00 (8.64–9.82) | 15.9 (14.8–17.4) | 493 (488–505) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 31.8 (28.5–45.6) | 58.9 (50.6–89.8) | 794 (785–796) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 1.24 (1.19–1.88) | 3.04 (2.81–5.28) | 117 (116–118) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.54 (0.33–0.82) | 1.26 (0.67–2.87) | 70 (68–71) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.52 (0.34–0.57) | 0.85 (0.68–1.05) | 73 (73–74) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub edited | 1.17 (1.12–1.54) | 2.56 (2.36–3.50) | 116 (115–117) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.69 (1.03–2.22) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 19.6 (17.3–22.6) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | leaf | 0.26 (0.25–0.46) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub | 0.97 (0.93–1.69) |  |

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, …

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

