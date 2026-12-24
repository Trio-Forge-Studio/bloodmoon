# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 1.43 / 2.77 / 4.32; at the end: 2.21 / 2.54 / 2.91. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| small | plain | roblox-ts 3.0.0-dev-d850993 | 14.7 | 28.4 | 5.18 | 9.04 | 5.17 | 9.26 | 11.8 | 22.0 | 12.0 | 23.6 | 423 | 1.15 | 6.31 | 6.14 | 11.0% | reference |
| small | plain | roblox-ts 3.0.0-dev-68648b0 | 13.7 | 25.2 | 4.32 | 7.74 | 5.73 | 10.4 | 12.1 | 23.3 | 13.3 | 23.1 | 427 | 1.11 | 6.56 | 6.39 | 6.1% | reference |
| small | plain | Bloodmoon | 0.88 | 0.94 | 0.02 | 0.04 | 0.36 | 0.42 | 0.32 | 0.35 | 0.79 | 0.76 | 82 | 0.37 | 0.35 | 0.72 | 0.3% | 197 identical, 0 different, 0 missing |
| small | plain | Bloodmoon --cores 1 | 0.89 | 0.90 | — | — | — | — | — | — | — | — | 81 | — | — | — | — | 197 identical, 0 different, 0 missing |
| small | plain | rbxts-rs 0.1.7 | 0.73 | 1.60 | 0.25 | 0.50 | 0.31 | 0.60 | 0.56 | 1.16 | 0.86 | 1.37 | 82 | 0.40 | 0.61 | 0.77 | 0.2% | 189 identical, 8 different (8 jsx-order), 0 missing |
| small | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 24.0 | 46.1 | 7.64 | 14.2 | 10.2 | 18.4 | 23.1 | 44.1 | 27.2 | 53.4 | 689 | 1.05 | 12.3 | 10.9 | 13.0% | reference |
| small | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 23.3 | 44.4 | 7.53 | 13.6 | 8.49 | 14.8 | 22.5 | 43.0 | 26.9 | 53.1 | 691 | 1.16 | 10.0 | 10.2 | 16.6% | reference |
| small | flamework-v1 | Bloodmoon | 1.38 | 1.40 | 0.03 | 0.05 | 1.60 | 1.62 | 1.51 | 1.57 | 1.46 | 1.50 | 95 | 1.40 | 1.30 | 1.37 | 0.2% | 186 identical, 0 different, 0 missing |
| small | flamework-v1 | Bloodmoon --cores 1 | 1.44 | 1.47 | — | — | — | — | — | — | — | — | 93 | — | — | — | — | 186 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 8dc50a1cf8b9b8ac7381de7771a43e8029beaf83, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T11:44:12.130Z |
| Bloodmoon --cores 1 | commit 8dc50a1cf8b9b8ac7381de7771a43e8029beaf83, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T11:44:12.130Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: small

Source files: plain 195, flamework-v1 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 14.7 (14.0–19.3) | 28.4 (27.7–36.2) | 423 (408–443) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.18 (4.59–6.07) | 9.04 (8.61–10.9) | 309 (305–310) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.17 (4.75–5.67) | 9.26 (8.77–10.4) | 318 (310–320) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 11.8 (11.4–12.8) | 22.0 (21.4–25.5) | 398 (395–412) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 12.0 (11.2–15.2) | 23.6 (21.0–28.7) | 406 (395–422) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 13.7 (12.5–14.3) | 25.2 (24.1–26.9) | 427 (413–443) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 4.32 (4.01–5.11) | 7.74 (7.43–9.06) | 313 (310–319) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 5.73 (5.28–7.06) | 10.4 (9.24–13.2) | 314 (313–336) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 12.1 (11.4–13.5) | 23.3 (21.1–24.9) | 398 (393–411) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 13.3 (11.4–13.6) | 23.1 (21.5–27.3) | 403 (396–411) | reference |
| Bloodmoon | Full build | 0.88 (0.78–1.35) | 0.94 (0.81–1.35) | 82 (81–83) | 197 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.02 (0.02–0.33) | 0.04 (0.03–0.45) | 8 (7–9) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 0.36 (0.33–0.47) | 0.42 (0.35–0.51) | 76 (75–77) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 0.32 (0.30–0.39) | 0.35 (0.33–0.41) | 75 (75–76) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Hub, type | 0.79 (0.73–0.82) | 0.76 (0.73–0.85) | 80 (78–81) | 197 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 0.89 (0.81–1.06) | 0.90 (0.83–1.07) | 81 (80–82) | 197 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 0.73 (0.67–1.18) | 1.60 (1.45–5.02) | 82 (82–82) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.25 (0.21–0.26) | 0.50 (0.38–0.67) | 50 (49–50) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.31 (0.25–1.36) | 0.60 (0.53–2.22) | 53 (53–53) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 0.56 (0.44–0.62) | 1.16 (0.97–1.41) | 79 (78–79) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, type | 0.86 (0.50–1.15) | 1.37 (1.09–3.13) | 78 (78–79) | 189 identical, 8 different (8 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 3.30 s of CPU: 11.0% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.15 (0.82–1.52) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 6.31 (5.41–9.27) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, type | 6.14 (5.00–9.43) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 1.84 s of CPU: 6.1% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.11 (0.81–1.88) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 6.56 (5.66–8.47) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, type | 6.39 (5.67–11.2) |  |
| Bloodmoon | none, for 30 s | — | 0.10 s of CPU: 0.3% of one core |
| Bloodmoon | leaf | 0.37 (0.27–0.38) |  |
| Bloodmoon | hub, body | 0.35 (0.25–0.38) |  |
| Bloodmoon | hub, type | 0.72 (0.63–0.92) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.06 s of CPU: 0.2% of one core |
| rbxts-rs 0.1.7 | leaf | 0.40 (0.26–1.01) |  |
| rbxts-rs 0.1.7 | hub, body | 0.61 (0.44–0.92) |  |
| rbxts-rs 0.1.7 | hub, type | 0.77 (0.60–1.65) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/components/item-tooltip.luau`, `out/client/ui/components/tabs.luau`, `out/client/ui/screens/codex-screen.luau`, `out/client/ui/screens/inventory-screen.luau`, `out/client/ui/screens/quest-log.luau`, `out/client/ui/screens/results-screen.luau`, `out/client/ui/screens/settings-screen.luau`, `out/client/ui/screens/shop-screen.luau`

rbxts-rs 0.1.7 in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 24.0 (22.0–26.7) | 46.1 (42.2–52.4) | 689 (679–702) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 7.64 (7.05–9.48) | 14.2 (12.6–19.2) | 423 (421–441) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 10.2 (8.62–13.5) | 18.4 (15.6–23.6) | 454 (433–467) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 23.1 (20.1–23.6) | 44.1 (42.1–45.5) | 663 (641–684) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 27.2 (21.7–29.7) | 53.4 (41.6–57.0) | 661 (653–688) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 23.3 (21.4–25.9) | 44.4 (40.2–49.4) | 691 (680–710) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 7.53 (6.61–11.7) | 13.6 (11.6–21.4) | 425 (415–431) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 8.49 (8.04–10.4) | 14.8 (14.4–19.3) | 448 (443–463) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 22.5 (20.3–25.5) | 43.0 (40.3–50.0) | 663 (633–677) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 26.9 (22.0–29.2) | 53.1 (43.5–58.6) | 664 (646–687) | reference |
| Bloodmoon | Full build | 1.38 (1.30–1.79) | 1.40 (1.32–1.81) | 95 (94–96) | 186 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.03 (0.02–0.07) | 0.05 (0.04–0.16) | 9 (8–9) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.60 (1.38–1.81) | 1.62 (1.39–1.84) | 95 (91–96) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 1.51 (1.39–1.75) | 1.57 (1.36–1.77) | 93 (89–96) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Hub, type | 1.46 (1.32–1.86) | 1.50 (1.34–1.88) | 95 (92–96) | 186 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 1.44 (1.42–1.52) | 1.47 (1.46–1.61) | 93 (92–95) | 186 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 3.91 s of CPU: 13.0% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.05 (0.96–1.51) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 12.3 (10.9–18.1) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, type | 10.9 (9.68–17.9) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 4.99 s of CPU: 16.6% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.16 (0.93–1.46) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 10.0 (9.09–12.9) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, type | 10.2 (9.48–21.2) |  |
| Bloodmoon | none, for 30 s | — | 0.06 s of CPU: 0.2% of one core |
| Bloodmoon | leaf | 1.40 (1.31–2.09) |  |
| Bloodmoon | hub, body | 1.30 (1.27–1.42) |  |
| Bloodmoon | hub, type | 1.37 (1.21–1.54) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

