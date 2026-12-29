# Benchmark results, 2026-12-28

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB) with a clock of 3195 MHz, 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.30 cores at most during the counted builds of one compiler in one scenario, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 4 of 169.

Kernel: its protections against weaknesses of the processor are off or not whole for retbleed, spec_rstack_overflow, spec_store_bypass, spectre_v1, spectre_v2, which makes page faults cheaper. No program had large pages, though the system would give them (always): most systems give none unasked, and they do not help every program alike.

Runs: 3 of each scenario with roblox-ts, and 25 with every other program, in rounds. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range. The warm-ups, each scenario (its rounds, interleaved) and each round of watch mode ran while the machine's queue held back every other build; work outside the queue could still run.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 1 of 16, Bloodmoon 0.1.0-alpha.9 3 of 128, Bloodmoon 0.1.0-alpha.9 --cores 1 0 of 25.

After each kind of edit, what every program but roblox-ts left was compared with what it writes for the same source from nothing, 3 times: every file was the same.

Turns: each kind of build of one size is one turn of the machine, its compilers in random order in each round. **Compare times within a turn only**: the machine may have another speed in the next. Its speed is that of one fixed program, Bloodmoon 3871d9f74238, on the plain medium game, at the beginning and the end of each turn. A turn in which it moved by more than a tenth was taken again.

| Size | Turn | Began, UTC | Load before, after | Cores used by others, at most | Builds, of them made again | The fixed program |
|---|---|---|---|---|---|---|
| large | Full build | 2026-12-28 00:26 | 1.39, 1.29 | 0.07 | 53, 0 | 0.68 s, 0.70 s |
| large | No change | 2026-12-28 00:39 | 2.07, 1.72 | 0.12 | 28, 0 | 0.71 s, 0.72 s |
| large | Leaf edited | 2026-12-28 00:41 | 1.45, 1.37 | 0.12 | 28, 0 | 0.71 s, 0.70 s |
| large | Hub, body | 2026-12-28 00:43 | 1.37, 1.41 | 0.30 | 32, 4 | 0.65 s, 0.69 s |
| large | Hub, type | 2026-12-28 00:46 | 1.41, 1.53 | 0.07 | 28, 0 | 0.61 s, 0.64 s |
| large | After an edit against from nothing | 2026-12-28 00:50 | 2.68, 2.55 | — | — | — |

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 25.5 | 37.8 | 5.29 | 9.27 | 5.45 | 9.43 | 22.8 | 34.5 | 22.6 | 34.0 | 1276 | — | — | — | — | reference |
| large | flamework-v1 | Bloodmoon 0.1.0-alpha.9 | 2.26 | 2.26 | 0.03 | 0.04 | 0.75 | 0.76 | 1.57 | 1.57 | 2.05 | 2.76 | 204 | — | — | — | — | 2390 identical, 0 different, 0 missing |
| large | flamework-v1 | Bloodmoon 0.1.0-alpha.9 --cores 1 | 2.20 | 2.21 | — | — | — | — | — | — | — | — | 202 | — | — | — | — | 2390 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| Bloodmoon 0.1.0-alpha.9 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |

## Size: large

Source files: flamework-v1 2388. Leaf edited: `server/services/quest-service.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2328.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 25.5 (24.4–26.1) | 37.8 (37.0–39.0) | 1276 (1267–1352) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.29 (5.21–5.95) | 9.27 (8.92–10.3) | 667 (666–668) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.45 (5.29–5.66) | 9.43 (9.18–9.94) | 700 (690–708) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 22.8 (22.1–24.5) | 34.5 (33.5–36.5) | 1290 (1260–1330) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 22.6 (22.0–25.3) | 34.0 (33.1–37.4) | 1252 (1247–1267) | reference |
| Bloodmoon 0.1.0-alpha.9 | Full build | 2.26 (1.87–2.69) | 2.26 (1.88–2.71) | 204 (204–204) | 2390 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | No change | 0.03 (0.02–0.70) | 0.04 (0.03–0.71) | 15 (15–171) | 2390 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Leaf edited | 0.75 (0.66–0.86) | 0.76 (0.66–0.87) | 173 (172–173) | 2390 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, body | 1.57 (1.37–1.95) | 1.57 (1.37–1.96) | 200 (200–200) | 2390 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, type | 2.05 (1.87–2.50) | 2.76 (2.61–3.34) | 289 (287–291) | 2390 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | Full build | 2.20 (1.85–2.64) | 2.21 (1.86–2.64) | 202 (202–202) | 2390 identical, 0 different, 0 missing |

