# Benchmark results, 2026-12-28

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB) with a clock of 3195 MHz, 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.10 cores at most during the counted builds of one compiler in one scenario, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 7 of 172.

Kernel: its protections against weaknesses of the processor are off or not whole for retbleed, spec_rstack_overflow, spec_store_bypass, spectre_v1, spectre_v2, which makes page faults cheaper. No program had large pages, though the system would give them (always): most systems give none unasked, and they do not help every program alike.

Runs: 3 of each scenario with roblox-ts, and 25 with every other program, in rounds. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range. The warm-ups, each scenario (its rounds, interleaved) and each round of watch mode ran while the machine's queue held back every other build; work outside the queue could still run.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 0 of 15, Bloodmoon 0.1.0-alpha.9 4 of 129, Bloodmoon 0.1.0-alpha.9 --cores 1 3 of 28.

After each kind of edit, what every program but roblox-ts left was compared with what it writes for the same source from nothing, 3 times: every file was the same.

Turns: each kind of build of one size is one turn of the machine, its compilers in random order in each round. **Compare times within a turn only**: the machine may have another speed in the next. Its speed is that of one fixed program, Bloodmoon 3871d9f74238, on the plain medium game, at the beginning and the end of each turn. A turn in which it moved by more than a tenth was taken again.

| Size | Turn | Began, UTC | Load before, after | Cores used by others, at most | Builds, of them made again | The fixed program |
|---|---|---|---|---|---|---|
| large | Full build | 2026-12-28 00:18 | 1.60, 1.85 | 0.09 | 60, 7 | 0.69 s, 0.66 s |
| large | No change | 2026-12-28 00:31 | 1.14, 1.13 | 0.04 | 28, 0 | 0.64 s, 0.63 s |
| large | Leaf edited | 2026-12-28 00:33 | 1.23, 1.16 | 0.10 | 28, 0 | 0.65 s, 0.70 s |
| large | Hub, body | 2026-12-28 00:35 | 1.60, 1.84 | 0.08 | 28, 0 | 0.61 s, 0.59 s |
| large | Hub, type | 2026-12-28 00:37 | 1.84, 2.07 | 0.06 | 28, 0 | 0.64 s, 0.69 s |
| large | After an edit against from nothing | 2026-12-28 00:50 | 1.97, 2.68 | — | — | — |

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | plain | roblox-ts 3.0.0-dev-d850993 | 16.1 | 23.8 | 2.58 | 4.23 | 2.72 | 4.51 | 14.7 | 21.4 | 13.8 | 20.8 | 731 | — | — | — | — | reference |
| large | plain | Bloodmoon 0.1.0-alpha.9 | 1.02 | 1.91 | 0.03 | 0.04 | 0.29 | 0.29 | 0.21 | 0.21 | 0.99 | 1.79 | 268 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | Bloodmoon 0.1.0-alpha.9 --cores 1 | 1.73 | 1.74 | — | — | — | — | — | — | — | — | 202 | — | — | — | — | 2403 identical, 0 different, 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| Bloodmoon 0.1.0-alpha.9 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |

## Size: large

Source files: plain 2401. Leaf edited: `client/controllers/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2340.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 16.1 (16.0–16.9) | 23.8 (23.7–25.0) | 731 (729–732) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 2.58 (2.49–2.73) | 4.23 (4.21–4.50) | 425 (424–427) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 2.72 (2.66–2.95) | 4.51 (4.42–4.88) | 429 (429–433) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 14.7 (14.0–15.4) | 21.4 (20.9–22.6) | 728 (702–734) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 13.8 (13.8–14.7) | 20.8 (20.4–21.6) | 704 (700–709) | reference |
| Bloodmoon 0.1.0-alpha.9 | Full build | 1.02 (0.82–1.49) | 1.91 (1.55–3.19) | 268 (264–270) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | No change | 0.03 (0.02–0.04) | 0.04 (0.03–0.05) | 14 (14–14) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Leaf edited | 0.29 (0.26–0.35) | 0.29 (0.27–0.36) | 109 (107–109) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, body | 0.21 (0.19–0.25) | 0.21 (0.19–0.25) | 87 (87–87) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, type | 0.99 (0.82–1.13) | 1.79 (1.55–2.03) | 272 (269–275) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | Full build | 1.73 (1.34–1.98) | 1.74 (1.35–1.99) | 202 (201–202) | 2403 identical, 0 different, 0 missing |

