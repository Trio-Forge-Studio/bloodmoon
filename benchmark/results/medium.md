# Benchmark results, 2026-12-28

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB) with a clock of 3195 MHz, 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.18 cores at most during the counted builds of one compiler in one scenario, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 23 of 623.

Kernel: its protections against weaknesses of the processor are off or not whole for retbleed, spec_rstack_overflow, spec_store_bypass, spectre_v1, spectre_v2, which makes page faults cheaper. No program had large pages, though the system would give them (always): most systems give none unasked, and some compilers take them while others refuse them.

Runs: 5 of each scenario, and 25 of the native compilers, in rounds of all compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range. The warm-ups, each scenario (its rounds, interleaved) and each round of watch mode ran while the machine's queue held back every other build; work outside the queue could still run.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 3 of 53, Bloodmoon 0.1.0-alpha.9 6 of 256, Bloodmoon 0.1.0-alpha.9 --cores 1 4 of 54, rbxts-rs 0.1.8 6 of 131, flamework-rs 0.1.6 (rbxtsc-fw) 4 of 129.

After each kind of edit, what each native compiler left was compared with what it writes for the same source from nothing, 12 times: every file was the same.

Turns: each kind of build of one size is one turn of the machine, with all compilers in it, in random order in each round. **Compare times within a turn only**: the machine may have another speed in the next. Its speed is that of one fixed program, Bloodmoon 3871d9f74238, on the plain medium game, at the beginning and the end of each turn. A turn in which it moved by more than a tenth was taken again.

| Size | Turn | Began, UTC | Load before, after | Cores used by others, at most | Builds, of them made again | The fixed program |
|---|---|---|---|---|---|---|
| medium | Full build | 2026-12-28 00:01 | 2.30, 1.38 | 0.18 | 167, 7 | 0.71 s, 0.65 s |
| medium | No change | 2026-12-28 00:15 | 2.05, 1.73 | 0.18 | 112, 2 | 0.64 s, 0.61 s |
| medium | Leaf edited | 2026-12-28 00:07 | 1.51, 1.50 | 0.11 | 121, 11 | 0.58 s, 0.58 s |
| medium | Hub, body | 2026-12-28 00:16 | 1.73, 1.60 | 0.11 | 112, 2 | 0.66 s, 0.71 s |
| medium | Hub, type | 2026-12-28 00:12 | 1.64, 1.97 | 0.08 | 111, 1 | 0.56 s, 0.59 s |
| medium | After an edit against from nothing | 2026-12-28 00:49 | 1.65, 1.97 | — | — | — |

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 6.64 | 11.2 | 1.49 | 2.74 | 1.64 | 2.94 | 5.95 | 10.1 | 5.21 | 9.04 | 476 | — | — | — | — | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | reference, not timed in this series |
| medium | plain | Bloodmoon 0.1.0-alpha.9 | 0.34 | 0.64 | 0.01 | 0.02 | 0.12 | 0.12 | 0.11 | 0.11 | 0.31 | 0.58 | 137 | — | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | Bloodmoon 0.1.0-alpha.9 --cores 1 | 0.52 | 0.53 | — | — | — | — | — | — | — | — | 100 | — | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.8 | 0.30 | 0.70 | 0.10 | 0.19 | 0.11 | 0.19 | 0.33 | 0.71 | 0.25 | 0.55 | 108 | — | — | — | — | 563 identical, 33 different (33 jsx-order), 0 missing |
| medium | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 11.2 | 19.7 | 2.33 | 4.06 | 2.58 | 4.68 | 10.4 | 18.3 | 9.03 | 16.5 | 805 | — | — | — | — | reference |
| medium | flamework-v1 | Bloodmoon 0.1.0-alpha.9 | 0.71 | 0.72 | 0.01 | 0.02 | 0.25 | 0.26 | 0.59 | 0.60 | 0.63 | 0.89 | 104 | — | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v1 | Bloodmoon 0.1.0-alpha.9 --cores 1 | 0.71 | 0.72 | — | — | — | — | — | — | — | — | 103 | — | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | reference, not timed in this series |
| medium | flamework-v2 | flamework-rs 0.1.6 (rbxtsc-fw) | 0.36 | 0.79 | 0.11 | 0.21 | 0.12 | 0.21 | 0.37 | 0.79 | 0.29 | 0.63 | 114 | — | — | — | — | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon 0.1.0-alpha.9 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.9 from npm, commit 9a032adec221b68bd415b65eb713d8bb713fd47d |
| rbxts-rs 0.1.8 | rbxts-rs-version 0.1.8, rbxts-rs-commit 9f190285ef9b2cc882b129dada2d8d3ab4d6d033, rbxts-rs-dirty false, tsrs-commit d86b8d160173d2e46edac6aa1edda8689b344bc9, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.6 (rbxtsc-fw) | rbxts-rs-version 0.1.8, rbxts-rs-commit 9f190285ef9b2cc882b129dada2d8d3ab4d6d033, rbxts-rs-dirty false, tsrs-commit d86b8d160173d2e46edac6aa1edda8689b344bc9, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.6, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594, flamework-v1 583, flamework-v2 583. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 523.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 6.64 (6.03–7.25) | 11.2 (10.2–12.1) | 476 (474–477) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 1.49 (1.47–1.60) | 2.74 (2.66–2.84) | 332 (329–333) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 1.64 (1.59–1.70) | 2.94 (2.88–3.06) | 335 (333–338) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 5.95 (5.63–6.58) | 10.1 (9.63–11.1) | 463 (462–481) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 5.21 (4.78–5.95) | 9.04 (8.42–10.3) | 463 (462–464) | reference |
| roblox-ts 3.0.0-dev-68648b0 | 21 builds, the same edits | not timed | — | — | reference, built on 2026-12-27 |
| Bloodmoon 0.1.0-alpha.9 | Full build | 0.34 (0.26–0.41) | 0.64 (0.51–0.78) | 137 (135–138) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | No change | 0.01 (0.01–0.01) | 0.02 (0.01–0.02) | 10 (10–10) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Leaf edited | 0.12 (0.10–0.16) | 0.12 (0.10–0.17) | 59 (59–60) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, body | 0.11 (0.09–0.13) | 0.11 (0.09–0.17) | 53 (53–53) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, type | 0.31 (0.28–0.42) | 0.58 (0.52–0.79) | 139 (136–140) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | Full build | 0.52 (0.41–0.61) | 0.53 (0.41–0.62) | 100 (100–101) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.8 | Full build | 0.30 (0.26–0.37) | 0.70 (0.63–0.88) | 108 (107–109) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | No change | 0.10 (0.09–0.13) | 0.19 (0.16–0.25) | 63 (59–66) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | Leaf edited | 0.11 (0.09–0.13) | 0.19 (0.17–0.24) | 68 (64–69) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | Hub, body | 0.33 (0.26–0.49) | 0.71 (0.60–1.10) | 108 (107–109) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.8 | Hub, type | 0.25 (0.23–0.33) | 0.55 (0.49–0.72) | 108 (107–109) | 563 identical, 33 different (33 jsx-order), 0 missing |

rbxts-rs 0.1.8: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 11.2 (10.8–12.6) | 19.7 (19.4–21.8) | 805 (792–813) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 2.33 (2.20–2.56) | 4.06 (3.86–4.47) | 465 (463–466) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 2.58 (2.54–2.85) | 4.68 (4.53–5.07) | 489 (487–491) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 10.4 (9.38–12.0) | 18.3 (16.5–20.5) | 784 (762–789) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 9.03 (8.52–9.61) | 16.5 (15.4–17.1) | 777 (774–789) | reference |
| Bloodmoon 0.1.0-alpha.9 | Full build | 0.71 (0.64–0.87) | 0.72 (0.65–0.88) | 104 (103–104) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | No change | 0.01 (0.01–0.21) | 0.02 (0.01–0.21) | 11 (10–77) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Leaf edited | 0.25 (0.22–0.33) | 0.26 (0.22–0.34) | 78 (78–78) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, body | 0.59 (0.48–0.73) | 0.60 (0.49–0.74) | 98 (98–99) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 | Hub, type | 0.63 (0.54–0.84) | 0.89 (0.80–1.22) | 144 (141–145) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.9 --cores 1 | Full build | 0.71 (0.62–0.88) | 0.72 (0.62–0.89) | 103 (103–103) | 585 identical, 0 different, 0 missing |

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | 21 builds, the same edits | not timed | — | — | reference, built on 2026-12-27 |
| flamework-rs 0.1.6 (rbxtsc-fw) | Full build | 0.36 (0.31–0.46) | 0.79 (0.68–1.03) | 114 (114–115) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | No change | 0.11 (0.09–0.14) | 0.21 (0.17–0.26) | 67 (63–69) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | Leaf edited | 0.12 (0.10–0.18) | 0.21 (0.18–0.31) | 71 (69–73) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | Hub, body | 0.37 (0.29–0.44) | 0.79 (0.63–0.95) | 113 (112–114) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.6 (rbxtsc-fw) | Hub, type | 0.29 (0.26–0.43) | 0.63 (0.55–0.92) | 113 (112–114) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

flamework-rs 0.1.6 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, …

