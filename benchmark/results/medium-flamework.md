# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.24 / 3.89 / 3.67; at the end: 2.01 / 2.51 / 2.77. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 37.0 | 68.8 | 10.3 | 18.3 | 10.3 | 18.8 | 32.3 | 59.6 | 34.5 | 65.0 | 806 | 1.95 | 22.4 | 21.1 | 21.7% | reference |
| medium | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 34.9 | 64.0 | 10.1 | 18.1 | 9.41 | 17.3 | 31.8 | 59.7 | 34.1 | 63.3 | 804 | 2.06 | 20.4 | 20.3 | 20.6% | reference |
| medium | flamework-v1 | Bloodmoon | 2.94 | 2.97 | 0.04 | 0.06 | 2.74 | 2.75 | 2.76 | 2.77 | 2.78 | 2.82 | 124 | 3.08 | 2.84 | 2.94 | 0.3% | 585 identical, 0 different, 0 missing |
| medium | flamework-v1 | Bloodmoon --cores 1 | 2.87 | 2.89 | — | — | — | — | — | — | — | — | 125 | — | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | 35.1 | 66.2 | 9.78 | 17.4 | 10.4 | 18.9 | 34.6 | 63.0 | 32.7 | 59.7 | 805 | 3.40 | 23.8 | 21.0 | 29.1% | reference |
| medium | flamework-v2 | flamework-rs 0.1.5 (rbxtsc-fw) | 1.28 | 3.14 | 0.54 | 0.94 | 0.42 | 0.94 | 1.38 | 3.03 | 1.63 | 4.38 | 117 | 0.34 | 1.70 | 1.11 | 0.6% | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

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

Source files: flamework-v1 583, flamework-v2 583. Leaf edited: `server/services/quest-service.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 523.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 37.0 (33.8–37.9) | 68.8 (62.1–70.1) | 806 (773–824) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 10.3 (8.81–13.1) | 18.3 (14.6–25.5) | 471 (468–483) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 10.3 (8.97–10.5) | 18.8 (16.2–20.6) | 490 (482–493) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 32.3 (31.1–34.4) | 59.6 (57.2–65.3) | 781 (769–807) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 34.5 (30.7–35.5) | 65.0 (55.1–66.0) | 775 (766–793) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 34.9 (33.7–39.3) | 64.0 (61.7–73.0) | 804 (799–834) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 10.1 (9.07–11.5) | 18.1 (15.9–20.5) | 471 (468–478) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 9.41 (9.30–12.2) | 17.3 (16.9–21.9) | 494 (485–510) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 31.8 (30.2–35.8) | 59.7 (54.3–68.0) | 773 (755–813) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 34.1 (29.9–36.4) | 63.3 (55.9–66.8) | 777 (766–800) | reference |
| Bloodmoon | Full build | 2.94 (2.63–3.23) | 2.97 (2.66–3.12) | 124 (123–126) | 585 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.04 (0.03–0.05) | 0.06 (0.05–0.07) | 10 (9–10) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 2.74 (2.60–2.83) | 2.75 (2.61–2.86) | 125 (123–126) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 2.76 (2.54–3.02) | 2.77 (2.57–3.03) | 127 (126–127) | 585 identical, 0 different, 0 missing |
| Bloodmoon | Hub, type | 2.78 (2.53–2.85) | 2.82 (2.56–2.87) | 125 (123–127) | 585 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 2.87 (2.62–2.97) | 2.89 (2.66–3.12) | 125 (124–126) | 585 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 6.52 s of CPU: 21.7% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.95 (1.57–2.55) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 22.4 (19.8–34.4) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, type | 21.1 (19.9–39.9) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 6.21 s of CPU: 20.6% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 2.06 (1.70–2.46) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 20.4 (18.9–26.1) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, type | 20.3 (18.7–21.0) |  |
| Bloodmoon | none, for 30 s | — | 0.08 s of CPU: 0.3% of one core |
| Bloodmoon | leaf | 3.08 (2.63–5.63) |  |
| Bloodmoon | hub, body | 2.84 (2.56–4.77) |  |
| Bloodmoon | hub, type | 2.94 (2.72–3.83) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 35.1 (33.1–39.3) | 66.2 (61.0–73.2) | 805 (802–837) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 9.78 (8.91–9.96) | 17.4 (15.4–17.9) | 478 (470–480) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 10.4 (9.25–11.7) | 18.9 (16.9–21.2) | 510 (492–528) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 34.6 (32.2–35.3) | 63.0 (58.6–63.9) | 786 (781–793) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 32.7 (32.0–35.5) | 59.7 (58.1–65.0) | 785 (781–810) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 1.28 (1.18–1.39) | 3.14 (2.78–3.56) | 117 (117–118) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.54 (0.34–0.98) | 0.94 (0.63–1.38) | 69 (63–70) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.42 (0.38–0.74) | 0.94 (0.72–1.82) | 74 (73–74) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub, body | 1.38 (1.07–2.17) | 3.03 (2.41–4.39) | 116 (116–116) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub, type | 1.63 (1.02–1.87) | 4.38 (2.33–6.93) | 116 (116–116) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 8.76 s of CPU: 29.1% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 3.40 (2.16–4.43) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 23.8 (22.3–26.7) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, type | 21.0 (19.5–25.8) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | none, for 30 s | — | 0.18 s of CPU: 0.6% of one core |
| flamework-rs 0.1.5 (rbxtsc-fw) | leaf | 0.34 (0.25–0.63) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub, body | 1.70 (1.15–2.12) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub, type | 1.11 (0.76–1.68) |  |

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, …

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

