# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 6.60 / 3.55 / 2.94; at the end: 2.99 / 2.96 / 2.88. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub edited wall | CPU | Peak MiB | Watch leaf | Watch hub | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| small | plain | roblox-ts 3.0.0-dev-d850993 | 13.2 | 24.0 | 4.05 | 7.34 | 4.60 | 8.00 | 10.7 | 18.9 | 417 | — | — | — | reference |
| small | plain | Bloodmoon | 1.18 | 1.17 | 1.07 | 1.09 | 1.04 | 1.05 | 1.04 | 1.06 | 98 | — | — | — | 197 identical, 0 different, 0 missing |
| small | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 18.7 | 35.3 | 5.99 | 10.3 | 7.28 | 12.6 | 16.7 | 30.7 | 667 | — | — | — | reference |
| small | flamework-v1 | Bloodmoon | 1.77 | 1.79 | 1.76 | 1.80 | 1.79 | 1.80 | 1.75 | 1.77 | 160 | — | — | — | 186 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| Bloodmoon | commit 946368e63d3834e90754d7b3ae0a1af1db70f652, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:34:47.273Z |

## Size: small

Source files: plain 195, flamework-v1 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 13.2 (12.2–17.6) | 24.0 (23.1–33.3) | 417 (410–438) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 4.05 (3.85–7.06) | 7.34 (6.92–11.6) | 307 (300–318) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 4.60 (4.40–4.94) | 8.00 (7.67–9.61) | 314 (313–317) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 10.7 (9.82–11.3) | 18.9 (18.1–21.4) | 399 (392–401) | reference |
| Bloodmoon | Full build | 1.18 (1.05–1.36) | 1.17 (1.07–1.39) | 98 (96–100) | 197 identical, 0 different, 0 missing |
| Bloodmoon | No change | 1.07 (0.97–1.14) | 1.09 (0.99–1.15) | 96 (96–100) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.04 (0.98–1.09) | 1.05 (1.00–1.10) | 97 (97–100) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 1.04 (0.97–1.11) | 1.06 (0.99–1.13) | 97 (96–101) | 197 identical, 0 different, 0 missing |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 18.7 (17.9–23.3) | 35.3 (32.8–44.8) | 667 (653–680) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.99 (5.87–7.09) | 10.3 (10.1–12.4) | 419 (417–421) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 7.28 (6.52–7.87) | 12.6 (11.6–13.8) | 434 (433–439) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 16.7 (16.4–21.2) | 30.7 (29.9–39.7) | 660 (644–668) | reference |
| Bloodmoon | Full build | 1.77 (1.73–1.89) | 1.79 (1.75–1.92) | 160 (156–166) | 186 identical, 0 different, 0 missing |
| Bloodmoon | No change | 1.76 (1.74–1.90) | 1.80 (1.75–1.92) | 160 (157–162) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.79 (1.73–1.85) | 1.80 (1.75–1.87) | 161 (159–167) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 1.75 (1.72–1.92) | 1.77 (1.75–1.95) | 159 (135–161) | 186 identical, 0 different, 0 missing |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

