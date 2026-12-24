# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 0.78 / 2.07 / 3.75; at the end: 2.00 / 2.23 / 3.06. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 19.5 | 34.9 | 8.47 | 16.4 | 8.43 | 15.2 | 22.1 | 39.7 | 478 | 1.56 | 13.4 | — | 27.9% | reference |
| medium | plain | Bloodmoon | 1.28 | 2.28 | 0.04 | 0.09 | 0.64 | 0.80 | 0.54 | 0.67 | 141 | 0.61 | 0.46 | — | 0.4% | 596 identical, 0 different, 0 missing |
| medium | plain | Bloodmoon (Blood 0.0.22) | 1.27 | 2.26 | 0.05 | 0.09 | 0.56 | 0.63 | 0.67 | 0.83 | 142 | 0.54 | 0.45 | — | 0.4% | 596 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| Bloodmoon | commit 23e60a1f316edf6d3ae43c00bcd6012f8f880849, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, from nothing (empty cache), built 2026-12-24T10:35:18Z |
| Bloodmoon (Blood 0.0.22) | commit 23e60a1f316edf6d3ae43c00bcd6012f8f880849, branch main, dirty package.lock only: walk at refs/tags/v0.0.22 (0d07ddc), as Blood 0.0.22 requires; not committed, blood blood 0.0.22 (#22a8a91f, store vintage #97d9c993), profile blood build --release, from nothing (empty cache), built 2026-12-24T10:25:28Z |

## Size: medium

Source files: plain 594. Leaf edited: `server/components/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 533.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 19.5 (17.6–22.1) | 34.9 (31.0–39.2) | 478 (473–479) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 8.47 (5.39–9.21) | 16.4 (9.39–18.1) | 337 (331–374) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 8.43 (6.52–9.26) | 15.2 (11.8–17.2) | 345 (335–351) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 22.1 (19.7–23.0) | 39.7 (35.9–43.6) | 473 (469–485) | reference |
| Bloodmoon | Full build | 1.28 (1.17–1.43) | 2.28 (2.03–2.57) | 141 (138–143) | 596 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.04 (0.04–0.20) | 0.09 (0.06–0.19) | 9 (9–10) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 0.64 (0.52–0.99) | 0.80 (0.62–1.73) | 87 (86–89) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 0.54 (0.50–0.77) | 0.67 (0.60–0.87) | 86 (84–87) | 596 identical, 0 different, 0 missing |
| Bloodmoon (Blood 0.0.22) | Full build | 1.27 (1.17–1.39) | 2.26 (2.01–2.74) | 142 (140–143) | 596 identical, 0 different, 0 missing |
| Bloodmoon (Blood 0.0.22) | No change | 0.05 (0.04–0.15) | 0.09 (0.08–0.21) | 9 (9–9) | 596 identical, 0 different, 0 missing |
| Bloodmoon (Blood 0.0.22) | Leaf edited | 0.56 (0.49–0.79) | 0.63 (0.59–1.04) | 87 (86–90) | 596 identical, 0 different, 0 missing |
| Bloodmoon (Blood 0.0.22) | Hub, body | 0.67 (0.50–0.78) | 0.83 (0.63–0.98) | 86 (86–86) | 596 identical, 0 different, 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 8.38 s of CPU: 27.9% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.56 (1.30–2.28) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 13.4 (11.1–22.2) |  |
| Bloodmoon | none, for 30 s | — | 0.12 s of CPU: 0.4% of one core |
| Bloodmoon | leaf | 0.61 (0.44–1.48) |  |
| Bloodmoon | hub, body | 0.46 (0.41–0.49) |  |
| Bloodmoon (Blood 0.0.22) | none, for 30 s | — | 0.12 s of CPU: 0.4% of one core |
| Bloodmoon (Blood 0.0.22) | leaf | 0.54 (0.41–0.83) |  |
| Bloodmoon (Blood 0.0.22) | hub, body | 0.45 (0.41–0.73) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

Bloodmoon (Blood 0.0.22) in Lune: server started, client started.

