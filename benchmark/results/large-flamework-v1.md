# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 3.26 / 3.71 / 3.68; at the end: 2.18 / 2.44 / 2.49. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 84.9 | 136 | 17.7 | 30.7 | 17.7 | 30.6 | 79.6 | 123 | 1329 | 8.00 | 73.5 | — | — | reference |
| large | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 86.3 | 137 | 15.3 | 26.1 | 16.3 | 27.3 | 79.8 | 125 | 1268 | 7.99 | 72.9 | — | — | reference |
| large | flamework-v1 | Bloodmoon | 13.2 | 13.2 | 13.0 | 13.0 | 12.9 | 12.9 | 12.8 | 12.8 | 316 | — | — | — | — | 2390 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 813cbecb263bcee0b252fe1afe0ac18506cc1ea3, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:49:50.936Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: large

Source files: flamework-v1 2388. Leaf edited: `server/services/quest-service.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2328.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 84.9 (83.4–90.8) | 136 (130–144) | 1329 (1248–1363) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 17.7 (15.2–19.1) | 30.7 (26.7–33.2) | 662 (645–666) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 17.7 (16.1–19.6) | 30.6 (27.6–35.7) | 701 (692–709) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 79.6 (74.2–85.0) | 123 (114–133) | 1287 (1131–1319) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 86.3 (79.1–89.5) | 137 (129–144) | 1268 (1162–1337) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 15.3 (14.6–17.5) | 26.1 (23.6–30.4) | 653 (649–663) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 16.3 (15.9–18.7) | 27.3 (26.6–32.9) | 689 (685–693) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 79.8 (73.2–80.9) | 125 (113–126) | 1261 (1241–1300) | reference |
| Bloodmoon | Full build | 13.2 (12.9–13.6) | 13.2 (12.9–13.6) | 316 (313–317) | 2390 identical, 0 different, 0 missing |
| Bloodmoon | No change | 13.0 (12.6–15.0) | 13.0 (12.6–15.0) | 316 (313–319) | 2390 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 12.9 (12.7–13.4) | 12.9 (12.7–13.4) | 311 (310–319) | 2390 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 12.8 (12.1–13.1) | 12.8 (12.1–13.3) | 312 (309–319) | 2390 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 8.00 (3.97–11.1) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 73.5 (69.6–87.2) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 7.99 (3.44–8.60) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 72.9 (68.5–82.1) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

