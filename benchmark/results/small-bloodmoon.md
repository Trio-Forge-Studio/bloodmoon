# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.99 / 3.66 / 3.65; at the end: 2.58 / 3.14 / 3.41. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| Bloodmoon | commit 7853659537a615804d1212c16fe02cda64d526f4, branch benchmark-game, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T00:52:09.972Z |

## Size: small

Source files: plain 195, flamework-v1 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 13.5 (12.5–15.0) | 25.3 (24.3–31.5) | 414 (409–423) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 4.79 (4.00–7.29) | 9.02 (7.35–14.2) | 311 (309–321) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.21 (4.95–6.82) | 9.03 (8.49–12.8) | 316 (314–322) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 11.9 (11.5–13.3) | 24.5 (21.7–25.6) | 414 (399–427) | reference |
| Bloodmoon | Full build | 3.01 (2.40–3.27) | 1.89 (1.62–2.02) | 95 (93–95) | 197 identical, 0 different, 0 missing |
| Bloodmoon | No change | 3.12 (2.69–5.58) | 1.88 (1.77–2.81) | 95 (94–95) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 3.70 (2.64–5.28) | 2.02 (1.82–2.29) | 94 (94–95) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 3.20 (2.94–4.47) | 1.99 (1.60–2.10) | 95 (92–95) | 197 identical, 0 different, 0 missing |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 22.3 (19.0–31.8) | 41.9 (35.0–64.3) | 684 (672–697) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 7.83 (6.49–8.90) | 14.7 (12.5–16.0) | 431 (419–437) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 7.82 (7.11–10.5) | 13.7 (12.3–17.9) | 438 (434–458) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 19.9 (18.4–23.2) | 37.0 (35.1–45.9) | 667 (662–671) | reference |
| Bloodmoon | Full build | not a time | — | — | **wrong**: 185 identical, 1 different, 0 missing |
| Bloodmoon | No change | not a time | — | — | **wrong**: 185 identical, 1 different, 0 missing |
| Bloodmoon | Leaf edited | not a time | — | — | **wrong**: 185 identical, 1 different, 0 missing |
| Bloodmoon | Hub edited | not a time | — | — | **wrong**: 185 identical, 1 different, 0 missing |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon: files that differ from roblox-ts 3.0.0-dev-d850993 in ways it does not document: `out/client/network.luau`

Bloodmoon in Lune: server started, client started.

