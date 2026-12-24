# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 1.61 / 1.80 / 2.32; at the end: 1.97 / 2.61 / 2.79. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub edited wall | CPU | Peak MiB | Watch leaf | Watch hub | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 34.5 | 61.3 | 9.23 | 15.9 | 10.1 | 18.1 | 33.1 | 60.5 | 798 | 1.97 | 25.0 | 21.5% | reference |
| medium | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 33.5 | 61.7 | 8.62 | 14.8 | 10.0 | 18.2 | 32.6 | 61.4 | 794 | 1.65 | 20.5 | 23.6% | reference |
| medium | flamework-v1 | Bloodmoon | 2.66 | 3.52 | 0.05 | 0.08 | 2.27 | 3.10 | 2.53 | 3.45 | 197 | 2.43 | 2.28 | 2.8% | 585 identical, 0 different, 0 missing |
| medium | flamework-v1 | Bloodmoon --cores 1 | 2.80 | 2.81 | — | — | — | — | — | — | 188 | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | 35.5 | 63.5 | 9.94 | 17.7 | 10.9 | 19.7 | 33.7 | 63.1 | 798 | 2.32 | 24.5 | 20.8% | reference |
| medium | flamework-v2 | flamework-rs 0.1.5 (rbxtsc-fw) | 1.43 | 3.60 | 0.51 | 1.20 | 0.45 | 0.90 | 1.65 | 3.58 | 117 | 0.30 | 1.35 | 1.2% | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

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

Source files: flamework-v1 583, flamework-v2 583. Leaf edited: `server/services/quest-service.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 153 files and in all by 523.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 34.5 (32.4–37.5) | 61.3 (58.0–68.2) | 798 (779–808) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 9.23 (7.68–12.2) | 15.9 (13.0–21.1) | 473 (468–475) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 10.1 (9.50–10.5) | 18.1 (16.8–19.2) | 493 (485–497) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 33.1 (30.6–35.8) | 60.5 (55.6–67.8) | 773 (765–788) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 33.5 (33.2–35.9) | 61.7 (59.8–66.4) | 794 (792–797) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 8.62 (8.50–11.2) | 14.8 (14.4–20.1) | 464 (460–468) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 10.0 (9.46–11.5) | 18.2 (16.2–19.8) | 493 (487–510) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 32.6 (30.5–33.3) | 61.4 (55.5–62.0) | 791 (723–807) | reference |
| Bloodmoon | Full build | 2.66 (2.26–2.68) | 3.52 (2.91–4.04) | 197 (196–199) | 585 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.05 (0.04–0.05) | 0.08 (0.06–0.10) | 10 (10–10) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 2.27 (2.20–2.53) | 3.10 (2.87–3.41) | 198 (195–202) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 2.53 (2.28–2.74) | 3.45 (3.08–3.78) | 197 (195–198) | 585 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 2.80 (2.54–2.93) | 2.81 (2.57–2.95) | 188 (184–191) | 585 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 6.47 s of CPU: 21.5% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.97 (1.51–4.07) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 25.0 (20.5–27.5) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 7.09 s of CPU: 23.6% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.65 (1.55–2.16) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 20.5 (18.5–24.6) |  |
| Bloodmoon | none, for 30 s | — | 0.83 s of CPU: 2.8% of one core |
| Bloodmoon | leaf | 2.43 (2.40–2.63) |  |
| Bloodmoon | hub | 2.28 (1.40–2.92) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 35.5 (33.1–35.7) | 63.5 (60.6–64.8) | 798 (783–820) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 9.94 (8.64–11.1) | 17.7 (15.2–20.7) | 483 (478–486) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 10.9 (10.0–11.8) | 19.7 (17.7–21.8) | 501 (497–516) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 33.7 (31.8–35.2) | 63.1 (58.7–67.0) | 780 (776–792) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 1.43 (1.09–2.22) | 3.60 (2.73–5.72) | 117 (115–118) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.51 (0.44–1.06) | 1.20 (0.85–2.85) | 70 (69–71) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.45 (0.35–2.00) | 0.90 (0.71–3.30) | 74 (74–74) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub edited | 1.65 (1.08–2.13) | 3.58 (2.57–6.25) | 116 (115–116) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 6.27 s of CPU: 20.8% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 2.32 (1.69–2.71) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 24.5 (21.4–26.0) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | none, for 30 s | — | 0.37 s of CPU: 1.2% of one core |
| flamework-rs 0.1.5 (rbxtsc-fw) | leaf | 0.30 (0.24–0.76) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub | 1.35 (0.99–1.77) |  |

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, …

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

