# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.49 / 4.00 / 3.63; at the end: 1.30 / 2.09 / 2.60. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub edited wall | CPU | Peak MiB | Watch leaf | Watch hub | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| small | plain | roblox-ts 3.0.0-dev-d850993 | 13.8 | 25.1 | 4.93 | 9.32 | 5.20 | 9.76 | 13.4 | 25.0 | 418 | 1.06 | 6.54 | 14.5% | reference |
| small | plain | roblox-ts 3.0.0-dev-68648b0 | 15.6 | 29.5 | 4.57 | 8.42 | 5.40 | 9.35 | 12.7 | 24.5 | 412 | 0.95 | 6.26 | 9.8% | reference |
| small | plain | Bloodmoon | 0.99 | 1.57 | 0.03 | 0.05 | 0.74 | 1.02 | 0.72 | 1.04 | 90 | 0.71 | 0.71 | 1.0% | 197 identical, 0 different, 0 missing |
| small | plain | Bloodmoon --cores 1 | 0.78 | 0.80 | — | — | — | — | — | — | 80 | — | — | — | 197 identical, 0 different, 0 missing |
| small | plain | rbxts-rs 0.1.7 | 0.65 | 1.46 | 0.25 | 0.57 | 0.28 | 0.61 | 0.59 | 1.33 | 82 | 0.21 | 0.67 | 0.5% | 189 identical, 8 different (8 jsx-order), 0 missing |
| small | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 21.9 | 41.3 | 7.13 | 12.6 | 7.66 | 13.7 | 21.5 | 42.1 | 675 | 1.21 | 9.90 | 11.4% | reference |
| small | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 23.2 | 46.1 | 7.23 | 12.3 | 8.48 | 14.7 | 19.8 | 38.3 | 680 | 1.03 | 10.7 | 15.4% | reference |
| small | flamework-v1 | Bloodmoon | 1.33 | 1.66 | 0.03 | 0.06 | 1.45 | 1.94 | 1.33 | 1.71 | 166 | 1.32 | 1.31 | 1.2% | 186 identical, 0 different, 0 missing |
| small | flamework-v1 | Bloodmoon --cores 1 | 1.46 | 1.49 | — | — | — | — | — | — | 170 | — | — | — | 186 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit ad5cd5a4bcd321708cc3d79bdaa5fa6f0cc56221, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T07:11:14.336Z |
| Bloodmoon --cores 1 | commit ad5cd5a4bcd321708cc3d79bdaa5fa6f0cc56221, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T07:11:14.336Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: small

Source files: plain 195, flamework-v1 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 13.8 (12.9–14.9) | 25.1 (24.0–28.1) | 418 (411–425) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 4.93 (4.10–5.92) | 9.32 (7.21–11.0) | 309 (307–316) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.20 (4.58–5.48) | 9.76 (8.19–10.0) | 315 (312–321) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 13.4 (13.0–17.1) | 25.0 (23.9–33.7) | 416 (414–419) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 15.6 (13.1–20.2) | 29.5 (23.2–38.5) | 412 (407–438) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 4.57 (4.21–5.44) | 8.42 (7.36–10.6) | 315 (308–329) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 5.40 (4.60–6.32) | 9.35 (8.30–10.9) | 314 (307–326) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 12.7 (12.2–13.3) | 24.5 (23.3–25.5) | 404 (395–408) | reference |
| Bloodmoon | Full build | 0.99 (0.72–1.62) | 1.57 (0.99–2.36) | 90 (88–91) | 197 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.03 (0.02–0.04) | 0.05 (0.04–0.08) | 8 (8–9) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 0.74 (0.66–0.77) | 1.02 (0.93–1.22) | 93 (92–95) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 0.72 (0.66–0.86) | 1.04 (0.90–1.26) | 92 (91–92) | 197 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 0.78 (0.75–1.02) | 0.80 (0.77–1.05) | 80 (79–81) | 197 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 0.65 (0.61–1.46) | 1.46 (1.32–3.38) | 82 (82–83) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.25 (0.24–0.45) | 0.57 (0.49–1.03) | 50 (48–50) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.28 (0.23–0.92) | 0.61 (0.41–1.43) | 53 (53–54) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub edited | 0.59 (0.58–2.64) | 1.33 (1.05–6.27) | 78 (77–79) | 189 identical, 8 different (8 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 4.37 s of CPU: 14.5% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.06 (0.85–2.15) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 6.54 (5.57–8.45) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 2.93 s of CPU: 9.8% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 0.95 (0.75–1.21) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 6.26 (5.54–7.80) |  |
| Bloodmoon | none, for 30 s | — | 0.29 s of CPU: 1.0% of one core |
| Bloodmoon | leaf | 0.71 (0.60–1.46) |  |
| Bloodmoon | hub | 0.71 (0.59–1.20) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.15 s of CPU: 0.5% of one core |
| rbxts-rs 0.1.7 | leaf | 0.21 (0.17–0.30) |  |
| rbxts-rs 0.1.7 | hub | 0.67 (0.47–0.76) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/components/item-tooltip.luau`, `out/client/ui/components/tabs.luau`, `out/client/ui/screens/codex-screen.luau`, `out/client/ui/screens/inventory-screen.luau`, `out/client/ui/screens/quest-log.luau`, `out/client/ui/screens/results-screen.luau`, `out/client/ui/screens/settings-screen.luau`, `out/client/ui/screens/shop-screen.luau`

rbxts-rs 0.1.7 in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 21.9 (20.1–27.0) | 41.3 (36.9–52.0) | 675 (664–690) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 7.13 (6.93–7.50) | 12.6 (11.9–13.3) | 425 (417–435) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 7.66 (7.26–9.37) | 13.7 (12.3–18.9) | 435 (431–447) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 21.5 (19.6–22.8) | 42.1 (36.3–43.5) | 673 (649–694) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 23.2 (22.0–26.0) | 46.1 (41.2–52.2) | 680 (668–691) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 7.23 (6.53–8.79) | 12.3 (11.4–16.1) | 424 (419–435) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 8.48 (7.85–9.85) | 14.7 (13.7–17.2) | 439 (431–442) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 19.8 (19.0–20.6) | 38.3 (36.2–39.7) | 657 (644–665) | reference |
| Bloodmoon | Full build | 1.33 (1.27–1.90) | 1.66 (1.60–2.47) | 166 (163–169) | 186 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.03 (0.02–0.03) | 0.06 (0.04–0.12) | 8 (7–8) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.45 (1.26–1.73) | 1.94 (1.58–2.24) | 166 (163–167) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 1.33 (1.21–1.66) | 1.71 (1.50–2.30) | 170 (162–172) | 186 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 1.46 (1.33–1.64) | 1.49 (1.34–1.67) | 170 (161–173) | 186 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 3.44 s of CPU: 11.4% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.21 (1.01–1.39) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 9.90 (9.77–11.4) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 4.64 s of CPU: 15.4% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.03 (0.92–1.39) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 10.7 (9.58–11.5) |  |
| Bloodmoon | none, for 30 s | — | 0.36 s of CPU: 1.2% of one core |
| Bloodmoon | leaf | 1.32 (1.19–1.35) |  |
| Bloodmoon | hub | 1.31 (1.12–1.99) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

