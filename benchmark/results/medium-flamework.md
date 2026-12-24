# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.41 / 2.92 / 2.91; at the end: 1.91 / 2.50 / 2.77. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub edited wall | CPU | Peak MiB | Watch leaf | Watch hub | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 34.2 | 61.5 | 8.78 | 15.4 | 10.5 | 19.1 | 35.8 | 66.2 | 775 | 1.85 | 23.7 | — | reference |
| medium | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 35.2 | 63.7 | 9.55 | 16.7 | 10.9 | 20.3 | 35.8 | 66.6 | 798 | 2.87 | 20.1 | — | reference |
| medium | flamework-v1 | Bloodmoon | 3.60 | 3.65 | 3.76 | 3.80 | 3.56 | 3.67 | 3.82 | 3.83 | 183 | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | 37.5 | 68.1 | 10.0 | 18.0 | 10.3 | 18.8 | 33.5 | 60.4 | 809 | 2.00 | 21.3 | — | reference |
| medium | flamework-v2 | flamework-rs 0.1.5 (rbxtsc-fw) | 1.68 | 3.99 | 0.42 | 0.93 | 0.41 | 0.80 | 1.21 | 2.86 | 117 | 0.29 | 0.97 | — | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 813cbecb263bcee0b252fe1afe0ac18506cc1ea3, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:49:50.936Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: medium

Source files: flamework-v1 583, flamework-v2 583. Leaf edited: `server/services/quest-service.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 153 files and in all by 523.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 34.2 (33.3–36.8) | 61.5 (60.6–67.0) | 775 (767–803) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 8.78 (8.29–12.7) | 15.4 (14.4–22.7) | 469 (468–489) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 10.5 (8.21–17.4) | 19.1 (14.4–33.3) | 500 (478–530) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 35.8 (31.6–38.9) | 66.2 (60.0–72.3) | 784 (756–829) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 35.2 (33.6–40.2) | 63.7 (62.4–74.0) | 798 (794–812) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 9.55 (8.17–11.0) | 16.7 (14.3–19.9) | 467 (463–484) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 10.9 (8.84–12.9) | 20.3 (15.6–24.3) | 493 (489–510) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 35.8 (32.4–41.0) | 66.6 (61.3–74.3) | 788 (781–805) | reference |
| Bloodmoon | Full build | 3.60 (3.42–4.19) | 3.65 (3.44–4.24) | 183 (181–184) | 585 identical, 0 different, 0 missing |
| Bloodmoon | No change | 3.76 (3.42–4.26) | 3.80 (3.45–4.31) | 182 (181–184) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 3.56 (3.46–3.77) | 3.67 (3.57–3.86) | 185 (183–186) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 3.82 (3.54–4.78) | 3.83 (3.58–4.92) | 184 (176–185) | 585 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.85 (1.74–3.33) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 23.7 (19.6–26.4) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 2.87 (1.70–3.11) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 20.1 (18.5–26.4) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 37.5 (34.5–41.3) | 68.1 (63.6–77.6) | 809 (788–826) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 10.0 (8.99–10.8) | 18.0 (15.6–18.7) | 483 (474–494) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 10.3 (9.04–13.2) | 18.8 (16.1–24.2) | 500 (494–512) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 33.5 (31.1–38.5) | 60.4 (56.6–73.7) | 807 (790–822) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 1.68 (1.52–2.05) | 3.99 (3.12–5.49) | 117 (117–117) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.42 (0.39–0.73) | 0.93 (0.88–1.61) | 69 (69–70) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.41 (0.39–0.54) | 0.80 (0.74–1.16) | 73 (72–74) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub edited | 1.21 (0.98–2.26) | 2.86 (2.26–5.82) | 116 (116–116) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | leaf | 2.00 (1.90–3.49) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 21.3 (19.0–30.1) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | leaf | 0.29 (0.28–0.58) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub | 0.97 (0.82–1.76) |  |

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, …

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

