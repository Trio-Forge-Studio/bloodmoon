# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 6.24 / 5.33 / 3.74; at the end: 2.94 / 3.35 / 3.39. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| Bloodmoon | commit f70015851100652815740a6b736899d044ce743b, branch benchmark-game, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:11:20.668Z |

## Size: small

Source files: plain 195, flamework-v1 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 13.2 (13.1–13.7) | 25.0 (24.4–27.0) | 414 (410–421) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.13 (4.17–6.35) | 9.02 (7.49–12.1) | 308 (304–315) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.06 (4.60–5.64) | 8.63 (8.14–10.6) | 315 (315–317) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 12.8 (11.4–13.8) | 23.0 (21.0–26.4) | 400 (392–415) | reference |
| Bloodmoon | Full build | not a time | — | — | **incomplete**: exit 139, problems in 0 files, 0 Luau files written |
| Bloodmoon | No change | not a time | — | — | **incomplete**: exit 139, problems in 0 files, 0 Luau files written |
| Bloodmoon | Leaf edited | not a time | — | — | **incomplete**: exit 139, problems in 0 files, 0 Luau files written |
| Bloodmoon | Hub edited | not a time | — | — | **incomplete**: exit 139, problems in 0 files, 0 Luau files written |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon did not complete. Files with problems: 0. First problems:

```
```

Bloodmoon in Lune: server failed (no script ran), client failed (no script ran).

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 23.9 (21.9–30.5) | 44.5 (42.6–57.2) | 679 (651–703) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 7.05 (6.71–8.46) | 12.5 (11.9–15.4) | 426 (417–430) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 7.78 (7.26–8.80) | 14.1 (13.3–15.4) | 443 (438–449) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 20.2 (19.6–22.7) | 39.0 (35.7–42.9) | 651 (647–658) | reference |
| Bloodmoon | Full build | 1.89 (1.77–2.32) | 1.92 (1.79–2.35) | 160 (158–165) | 186 identical, 0 different, 0 missing |
| Bloodmoon | No change | 1.81 (1.71–2.63) | 1.83 (1.73–2.68) | 159 (156–163) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.86 (1.78–2.01) | 1.89 (1.80–2.04) | 162 (159–167) | 186 identical, 0 different, 0 missing |
| Bloodmoon | Hub edited | 1.82 (1.70–2.44) | 1.86 (1.73–2.51) | 162 (157–163) | 186 identical, 0 different, 0 missing |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

