# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 1.99 / 2.39 / 2.47; at the end: 5.05 / 3.38 / 2.95. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | 77.7 | 120 | 16.4 | 27.6 | 16.9 | 28.7 | 78.4 | 122 | 1291 | 9.32 | 74.9 | — | — | reference |
| large | flamework-v2 | flamework-rs 0.1.5 (rbxtsc-fw) | 3.23 | 8.81 | 1.10 | 2.20 | 1.22 | 2.08 | 3.10 | 8.04 | 246 | 0.59 | 3.63 | — | — | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 813cbecb263bcee0b252fe1afe0ac18506cc1ea3, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:49:50.936Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: large

Source files: flamework-v2 2388. Leaf edited: `server/services/quest-service.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2328.

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 77.7 (75.6–81.6) | 120 (116–130) | 1291 (1237–1354) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 16.4 (14.1–19.6) | 27.6 (23.7–33.9) | 660 (652–668) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 16.9 (15.5–17.7) | 28.7 (27.2–30.8) | 678 (669–694) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 78.4 (74.1–80.0) | 122 (111–125) | 1266 (1229–1324) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 3.23 (2.79–3.84) | 8.81 (7.46–12.1) | 246 (244–247) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 1.10 (0.94–3.14) | 2.20 (1.90–7.99) | 138 (137–138) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 1.22 (0.94–1.42) | 2.08 (1.78–3.03) | 139 (137–142) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub, body | 3.10 (2.79–7.28) | 8.04 (6.82–18.1) | 258 (254–260) | 2255 identical, 136 different (3 ts7-order, 133 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | leaf | 9.32 (5.10–9.89) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 74.9 (73.2–93.6) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | leaf | 0.59 (0.46–0.88) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub, body | 3.63 (3.21–5.41) |  |

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, …

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

