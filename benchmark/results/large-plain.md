# Benchmark results, 2026-12-28

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB) with a clock of 3195 MHz, 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.10 cores at most during the counted builds of one compiler in one scenario, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 12 of 302.

Kernel: its protections against weaknesses of the processor are off or not whole for retbleed, spec_rstack_overflow, spec_store_bypass, spectre_v1, spectre_v2, which makes page faults cheaper. No program had large pages, though the system would give them (always): most systems give none unasked, and some compilers take them while others refuse them.

Runs: 3 of each scenario, and 25 of the native compilers, in rounds of all compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range. The warm-ups, each scenario (its rounds, interleaved) and each round of watch mode ran while the machine's queue held back every other build; work outside the queue could still run.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 0 of 15, Bloodmoon 0.1.0-alpha.9 4 of 129, Bloodmoon 0.1.0-alpha.9 --cores 1 3 of 28, rbxts-rs 0.1.8 5 of 130.

After each kind of edit, what each native compiler left was compared with what it writes for the same source from nothing, 6 times: every file was the same.

Turns: each kind of build of one size is one turn of the machine, with all compilers in it, in random order in each round. **Compare times within a turn only**: the machine may have another speed in the next. Its speed is that of one fixed program, Bloodmoon 3871d9f74238, on the plain medium game, at the beginning and the end of each turn. A turn in which it moved by more than a tenth was taken again.

| Size | Turn | Began, UTC | Load before, after | Cores used by others, at most | Builds, of them made again | The fixed program |
|---|---|---|---|---|---|---|
| large | Full build | 2026-12-28 00:18 | 1.60, 1.85 | 0.10 | 88, 10 | 0.69 s, 0.66 s |
| large | No change | 2026-12-28 00:31 | 1.14, 1.13 | 0.04 | 53, 0 | 0.64 s, 0.63 s |
| large | Leaf edited | 2026-12-28 00:33 | 1.23, 1.16 | 0.10 | 54, 1 | 0.65 s, 0.70 s |
| large | Hub, body | 2026-12-28 00:35 | 1.60, 1.84 | 0.08 | 53, 0 | 0.61 s, 0.59 s |
| large | Hub, type | 2026-12-28 00:37 | 1.84, 2.07 | 0.06 | 54, 1 | 0.64 s, 0.69 s |
| large | After an edit against from nothing | 2026-12-28 00:50 | 1.97, 2.68 | — | — | — |

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | plain | roblox-ts 3.0.0-dev-d850993 | 16.1 | 23.8 | 2.58 | 4.23 | 2.72 | 4.51 | 14.7 | 21.4 | 13.8 | 20.8 | 731 | — | — | — | — | reference |
| large | plain | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | reference, not timed in this series |
| large | plain | Bloodmoon 0.1.0-alpha.9 | 1.02 | 1.91 | 0.03 | 0.04 | 0.29 | 0.29 | 0.21 | 0.21 | 0.99 | 1.79 | 268 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | Bloodmoon 0.1.0-alpha.9 --cores 1 | 1.73 | 1.74 | — | — | — | — | — | — | — | — | 202 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | rbxts-rs 0.1.8 | 0.98 | 2.40 | 0.30 | 0.52 | 0.31 | 0.51 | 0.79 | 1.76 | 0.86 | 1.95 | 230 | — | — | — | — | 2270 identical, 133 different (133 jsx-order), 0 missing |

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

Source files: plain 2401. Leaf edited: `client/controllers/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2340.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 16.1 (16.0–16.9) | 23.8 (23.7–25.0) | 731 (729–732) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 2.58 (2.49–2.73) | 4.23 (4.21–4.50) | 425 (424–427) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 2.72 (2.66–2.95) | 4.51 (4.42–4.88) | 429 (429–433) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 14.7 (14.0–15.4) | 21.4 (20.9–22.6) | 728 (702–734) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 13.8 (13.8–14.7) | 20.8 (20.4–21.6) | 704 (700–709) | reference |
| roblox-ts 3.0.0-dev-68648b0 | 13 builds, the same edits | not timed | — | — | reference, built on 2026-12-27 |
| Bloodmoon 0.1.0-alpha.9 | Full build | 1.02 (0.82–1.49) | 1.91 (1.55–3.19) | 268 (264–270) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | No change | 0.03 (0.02–0.04) | 0.04 (0.03–0.05) | 14 (14–14) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Leaf edited | 0.29 (0.26–0.35) | 0.29 (0.27–0.36) | 109 (107–109) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, body | 0.21 (0.19–0.25) | 0.21 (0.19–0.25) | 87 (87–87) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, type | 0.99 (0.82–1.13) | 1.79 (1.55–2.03) | 272 (269–275) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | Full build | 1.73 (1.34–1.98) | 1.74 (1.35–1.99) | 202 (201–202) | 2403 identical, 0 different, 0 missing |
| rbxts-rs 0.1.8 | Full build | 0.98 (0.75–1.18) | 2.40 (1.81–2.84) | 230 (228–231) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | No change | 0.30 (0.26–0.40) | 0.52 (0.44–0.66) | 125 (123–126) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | Leaf edited | 0.31 (0.27–0.35) | 0.51 (0.44–0.56) | 130 (127–133) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | Hub, body | 0.79 (0.69–0.98) | 1.76 (1.59–2.08) | 233 (231–235) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | Hub, type | 0.86 (0.75–0.99) | 1.95 (1.71–2.27) | 233 (231–238) | 2270 identical, 133 different (133 jsx-order), 0 missing |

rbxts-rs 0.1.8: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, `out/client/ui/codex/biomes/copperdowns/hooded-harrier-card.luau`, …

