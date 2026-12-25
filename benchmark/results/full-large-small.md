# Benchmark results, 2026-12-25

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.18 cores before it, 0.25 at most during the counted builds of one compiler in one scenario, and 0.21 after it, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 2 of 52.

Load average at the start: 0.99 / 1.95 / 2.23; when a build started: 1.43 to 2.67; at the end: 2.29 / 1.95 / 2.06. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 1 of 11, roblox-ts 3.0.0-dev-68648b0 0 of 10, Bloodmoon 0.1.0-alpha.2 1 of 11, Bloodmoon 0.1.0-alpha.2 --cores 1 0 of 10, rbxts-rs 0.1.7 0 of 10.

One fixed program, Bloodmoon 3871d9f74238948a355ac601b1e0e3185341e8c9, built the plain large game in turns with the rest: 2.51 s (the beginning), 2.66 s (before small), 2.69 s (the end). The machine kept its speed: from its fastest to its slowest it took 7.3% of wall and 7.1% of CPU time more. Times of another series are not to be compared with these.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| large | plain | roblox-ts 3.0.0-dev-d850993 | 20.7 | 31.2 | 734 | — | — | — | — | reference |
| large | plain | roblox-ts 3.0.0-dev-68648b0 | 20.7 | 30.8 | 733 | — | — | — | — | reference |
| large | plain | Bloodmoon 0.1.0-alpha.2 | 2.87 | 2.88 | 239 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | Bloodmoon 0.1.0-alpha.2 --cores 1 | 2.75 | 2.75 | 239 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | rbxts-rs 0.1.7 | 1.26 | 3.18 | 236 | — | — | — | — | 2270 identical, 133 different (133 jsx-order), 0 missing |
| small | plain | roblox-ts 3.0.0-dev-d850993 | 6.13 | 10.7 | 410 | — | — | — | — | reference |
| small | plain | roblox-ts 3.0.0-dev-68648b0 | 6.00 | 10.8 | 408 | — | — | — | — | reference |
| small | plain | Bloodmoon 0.1.0-alpha.2 | 0.47 | 0.49 | 89 | — | — | — | — | 197 identical, 0 different, 0 missing |
| small | plain | Bloodmoon 0.1.0-alpha.2 --cores 1 | 0.50 | 0.51 | 91 | — | — | — | — | 197 identical, 0 different, 0 missing |
| small | plain | rbxts-rs 0.1.7 | 0.30 | 0.64 | 82 | — | — | — | — | 189 identical, 8 different (8 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon 0.1.0-alpha.2 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.2 from npm, commit 8d334f5356b69a9980c92a77a875e0e4b9a3d15c |
| Bloodmoon 0.1.0-alpha.2 --cores 1 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.2 from npm, commit 8d334f5356b69a9980c92a77a875e0e4b9a3d15c |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: large

Source files: plain 2401. Leaf edited: `client/controllers/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2340.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 20.7 (20.5–22.3) | 31.2 (30.4–33.3) | 734 (722–738) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 20.7 (19.4–21.9) | 30.8 (28.9–32.7) | 733 (732–736) | reference |
| Bloodmoon 0.1.0-alpha.2 | Full build | 2.87 (2.68–3.02) | 2.88 (2.69–3.00) | 239 (237–240) | 2403 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 --cores 1 | Full build | 2.75 (2.50–3.03) | 2.75 (2.52–3.05) | 239 (236–240) | 2403 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 1.26 (1.12–1.44) | 3.18 (2.87–3.73) | 236 (235–239) | 2270 identical, 133 different (133 jsx-order), 0 missing |

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, `out/client/ui/codex/biomes/copperdowns/hooded-harrier-card.luau`, …

## Size: small

Source files: plain 195. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 53 files and in all by 134.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 6.13 (6.10–6.16) | 10.7 (10.7–11.5) | 410 (409–422) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 6.00 (5.85–6.14) | 10.8 (10.4–10.8) | 408 (404–409) | reference |
| Bloodmoon 0.1.0-alpha.2 | Full build | 0.47 (0.46–0.49) | 0.49 (0.47–0.50) | 89 (87–90) | 197 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 --cores 1 | Full build | 0.50 (0.42–0.52) | 0.51 (0.43–0.53) | 91 (88–91) | 197 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 0.30 (0.29–0.57) | 0.64 (0.60–1.05) | 82 (81–82) | 189 identical, 8 different (8 jsx-order), 0 missing |

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/components/item-tooltip.luau`, `out/client/ui/components/tabs.luau`, `out/client/ui/screens/codex-screen.luau`, `out/client/ui/screens/inventory-screen.luau`, `out/client/ui/screens/quest-log.luau`, `out/client/ui/screens/results-screen.luau`, `out/client/ui/screens/settings-screen.luau`, `out/client/ui/screens/shop-screen.luau`

