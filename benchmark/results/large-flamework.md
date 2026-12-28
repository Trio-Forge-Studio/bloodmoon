# Benchmark results, 2026-12-28

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB) with a clock of 3195 MHz, 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.30 cores at most during the counted builds of one compiler in one scenario, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 7 of 297.

Kernel: its protections against weaknesses of the processor are off or not whole for retbleed, spec_rstack_overflow, spec_store_bypass, spectre_v1, spectre_v2, which makes page faults cheaper. No program had large pages, though the system would give them (always): most systems give none unasked, and some compilers take them while others refuse them.

Runs: 3 of each scenario, and 25 of the native compilers, in rounds of all compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range. The warm-ups, each scenario (its rounds, interleaved) and each round of watch mode ran while the machine's queue held back every other build; work outside the queue could still run.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 1 of 16, Bloodmoon 0.1.0-alpha.9 3 of 128, Bloodmoon 0.1.0-alpha.9 --cores 1 0 of 25, flamework-rs 0.1.6 (rbxtsc-fw) 3 of 128.

After each kind of edit, what each native compiler left was compared with what it writes for the same source from nothing, 6 times: every file was the same.

Turns: each kind of build of one size is one turn of the machine, with all compilers in it, in random order in each round. **Compare times within a turn only**: the machine may have another speed in the next. Its speed is that of one fixed program, Bloodmoon 3871d9f74238, on the plain medium game, at the beginning and the end of each turn. A turn in which it moved by more than a tenth was taken again.

| Size | Turn | Began, UTC | Load before, after | Cores used by others, at most | Builds, of them made again | The fixed program |
|---|---|---|---|---|---|---|
| large | Full build | 2026-12-28 00:26 | 1.39, 1.29 | 0.07 | 78, 0 | 0.68 s, 0.70 s |
| large | No change | 2026-12-28 00:39 | 2.07, 1.72 | 0.12 | 53, 0 | 0.71 s, 0.72 s |
| large | Leaf edited | 2026-12-28 00:41 | 1.45, 1.37 | 0.12 | 54, 1 | 0.71 s, 0.70 s |
| large | Hub, body | 2026-12-28 00:43 | 1.37, 1.41 | 0.30 | 59, 6 | 0.65 s, 0.69 s |
| large | Hub, type | 2026-12-28 00:46 | 1.41, 1.53 | 0.07 | 53, 0 | 0.61 s, 0.64 s |
| large | After an edit against from nothing | 2026-12-28 00:50 | 2.68, 2.55 | — | — | — |

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 25.5 | 37.8 | 5.29 | 9.27 | 5.45 | 9.43 | 22.8 | 34.5 | 22.6 | 34.0 | 1276 | — | — | — | — | reference |
| large | flamework-v1 | Bloodmoon 0.1.0-alpha.9 | 2.26 | 2.26 | 0.03 | 0.04 | 0.75 | 0.76 | 1.57 | 1.57 | 2.05 | 2.76 | 204 | — | — | — | — | 2390 identical, 0 different, 0 missing |
| large | flamework-v1 | Bloodmoon 0.1.0-alpha.9 --cores 1 | 2.20 | 2.21 | — | — | — | — | — | — | — | — | 202 | — | — | — | — | 2390 identical, 0 different, 0 missing |
| large | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | reference, not timed in this series |
| large | flamework-v2 | flamework-rs 0.1.6 (rbxtsc-fw) | 1.08 | 2.52 | 0.42 | 0.66 | 0.37 | 0.58 | 0.95 | 2.10 | 0.91 | 2.06 | 242 | — | — | — | — | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon 0.1.0-alpha.9 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |
| rbxts-rs 0.1.8 | rbxts-rs-version 0.1.8, rbxts-rs-commit 9f190285ef9b2cc882b129dada2d8d3ab4d6d033, rbxts-rs-dirty false, tsrs-commit d86b8d160173d2e46edac6aa1edda8689b344bc9, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.6 (rbxtsc-fw) | rbxts-rs-version 0.1.8, rbxts-rs-commit 9f190285ef9b2cc882b129dada2d8d3ab4d6d033, rbxts-rs-dirty false, tsrs-commit d86b8d160173d2e46edac6aa1edda8689b344bc9, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.6, profile release (cargo install, fat LTO) |

## Size: large

Source files: flamework-v1 2388, flamework-v2 2388. Leaf edited: `server/services/quest-service.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2328.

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

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | 13 builds, the same edits | not timed | — | — | reference, built on 2026-12-28 |
| flamework-rs 0.1.6 (rbxtsc-fw) | Full build | 1.08 (0.92–1.37) | 2.52 (2.21–3.20) | 242 (240–243) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | No change | 0.42 (0.33–0.47) | 0.66 (0.54–0.76) | 135 (134–137) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | Leaf edited | 0.37 (0.32–0.50) | 0.58 (0.50–0.78) | 136 (134–139) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | Hub, body | 0.95 (0.85–1.06) | 2.10 (1.84–2.36) | 254 (250–255) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | Hub, type | 0.91 (0.82–1.11) | 2.06 (1.79–2.42) | 253 (251–255) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |

flamework-rs 0.1.6 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, …

