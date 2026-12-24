# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 1.54 / 2.13 / 2.58; at the end: 2.21 / 2.57 / 2.69. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | plain | roblox-ts 3.0.0-dev-d850993 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | reference |
| large | plain | roblox-ts 3.0.0-dev-68648b0 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | reference |
| large | plain | Bloodmoon | 5.40 | 5.60 | 0.10 | 0.15 | 1.74 | 1.77 | 1.32 | 1.33 | 5.40 | 5.42 | 230 | 1.23 | 1.25 | 4.87 | 0.6% | 2403 identical, 0 different, 0 missing |
| large | plain | Bloodmoon --cores 1 | 5.36 | 5.39 | — | — | — | — | — | — | — | — | 229 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | rbxts-rs 0.1.7 | 3.40 | 10.1 | 1.39 | 3.25 | 1.27 | 3.40 | 3.07 | 7.59 | 3.27 | 8.86 | 236 | 0.56 | 2.60 | 3.34 | 0.5% | 2270 identical, 133 different (133 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 8dc50a1cf8b9b8ac7381de7771a43e8029beaf83, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T11:44:12.130Z |
| Bloodmoon --cores 1 | commit 8dc50a1cf8b9b8ac7381de7771a43e8029beaf83, branch main, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T11:44:12.130Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: large

Source files: plain 2401. Leaf edited: `client/controllers/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2340.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | not timed | — | — | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | not timed | — | — | reference |
| Bloodmoon | Full build | 5.40 (5.36–5.64) | 5.60 (5.40–5.66) | 230 (228–232) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | No change | 0.10 (0.08–0.12) | 0.15 (0.10–0.33) | 13 (13–14) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 1.74 (1.34–2.05) | 1.77 (1.34–2.05) | 149 (139–150) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 1.32 (1.22–1.77) | 1.33 (1.21–1.79) | 149 (148–150) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | Hub, type | 5.40 (5.01–5.42) | 5.42 (5.26–5.46) | 233 (229–233) | 2403 identical, 0 different, 0 missing |
| Bloodmoon --cores 1 | Full build | 5.36 (5.32–5.82) | 5.39 (5.33–5.90) | 229 (227–231) | 2403 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 3.40 (2.58–3.97) | 10.1 (8.00–13.8) | 236 (232–238) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 1.39 (1.18–2.19) | 3.25 (2.92–4.32) | 127 (125–132) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 1.27 (1.09–1.73) | 3.40 (1.89–5.21) | 130 (129–131) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 3.07 (2.45–4.27) | 7.59 (6.40–12.9) | 239 (237–241) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, type | 3.27 (2.67–5.90) | 8.86 (7.35–12.3) | 238 (235–240) | 2270 identical, 133 different (133 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| Bloodmoon | none, for 30 s | — | 0.17 s of CPU: 0.6% of one core |
| Bloodmoon | leaf | 1.23 (1.17–1.79) |  |
| Bloodmoon | hub, body | 1.25 (1.08–1.83) |  |
| Bloodmoon | hub, type | 4.87 (4.60–5.69) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.16 s of CPU: 0.5% of one core |
| rbxts-rs 0.1.7 | leaf | 0.56 (0.47–0.75) |  |
| rbxts-rs 0.1.7 | hub, body | 2.60 (2.29–3.25) |  |
| rbxts-rs 0.1.7 | hub, type | 3.34 (1.99–3.83) |  |

Bloodmoon in Lune: server started, client started.

Bloodmoon --cores 1 in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, `out/client/ui/codex/biomes/copperdowns/hooded-harrier-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

