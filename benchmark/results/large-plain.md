# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.03 / 2.51 / 2.77; at the end: 3.67 / 3.80 / 3.70. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| large | plain | roblox-ts 3.0.0-dev-d850993 | 49.7 | 76.7 | 9.48 | 15.7 | 10.6 | 17.7 | 53.4 | 83.1 | 732 | 8.86 | 52.2 | — | — | reference |
| large | plain | roblox-ts 3.0.0-dev-68648b0 | 46.5 | 72.0 | 11.0 | 18.7 | 10.9 | 17.9 | 52.2 | 83.7 | 734 | 7.54 | 48.9 | — | — | reference |
| large | plain | Bloodmoon | 7.49 | 7.51 | 7.81 | 7.84 | 7.97 | 8.01 | 7.90 | 7.93 | 275 | — | — | — | — | 2403 identical, 0 different, 0 missing |
| large | plain | rbxts-rs 0.1.7 | 3.11 | 9.37 | 1.13 | 2.63 | 1.26 | 2.82 | 3.21 | 8.15 | 237 | 0.64 | 2.38 | — | — | 2270 identical, 133 different (133 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 813cbecb263bcee0b252fe1afe0ac18506cc1ea3, branch benchmark-sizes, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T03:49:50.936Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: large

Source files: plain 2401. Leaf edited: `client/controllers/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 608 files and in all by 2340.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 49.7 (45.1–51.8) | 76.7 (67.1–81.1) | 732 (726–745) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 9.48 (8.76–14.6) | 15.7 (14.4–27.5) | 429 (422–439) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 10.6 (8.93–11.3) | 17.7 (14.1–19.9) | 432 (427–433) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 53.4 (52.9–57.1) | 83.1 (81.2–89.6) | 723 (711–747) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 46.5 (41.9–52.8) | 72.0 (63.2–81.4) | 734 (720–739) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 11.0 (8.68–11.7) | 18.7 (13.7–20.0) | 426 (421–433) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 10.9 (9.83–14.5) | 17.9 (16.4–24.1) | 436 (427–441) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 52.2 (48.5–55.8) | 83.7 (73.8–89.3) | 715 (708–732) | reference |
| Bloodmoon | Full build | 7.49 (7.28–8.38) | 7.51 (7.31–8.48) | 275 (273–278) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | No change | 7.81 (7.62–9.78) | 7.84 (7.64–9.81) | 274 (273–277) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | Leaf edited | 7.97 (7.24–9.15) | 8.01 (7.27–9.17) | 274 (273–277) | 2403 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 7.90 (7.45–8.86) | 7.93 (7.47–8.99) | 277 (273–278) | 2403 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 3.11 (2.61–4.44) | 9.37 (7.19–12.5) | 237 (235–238) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 1.13 (1.07–2.15) | 2.63 (1.97–5.63) | 127 (126–128) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 1.26 (1.12–2.00) | 2.82 (2.43–3.91) | 130 (126–133) | 2270 identical, 133 different (133 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 3.21 (2.94–4.42) | 8.15 (7.22–9.70) | 237 (235–237) | 2270 identical, 133 different (133 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 8.86 (2.94–11.0) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 52.2 (51.3–67.0) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 7.54 (3.56–9.09) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 48.9 (45.7–53.9) |  |
| rbxts-rs 0.1.7 | leaf | 0.64 (0.49–1.26) |  |
| rbxts-rs 0.1.7 | hub, body | 2.38 (2.01–3.35) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/ashwaste/ashen-shade-card.luau`, `out/client/ui/codex/biomes/ashwaste/ashen-warden-card.luau`, `out/client/ui/codex/biomes/ashwaste/burrowing-toad-card.luau`, `out/client/ui/codex/biomes/ashwaste/grim-moth-card.luau`, `out/client/ui/codex/biomes/ashwaste/weeping-raven-card.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/cinderwaste/gnarled-wisp-card.luau`, `out/client/ui/codex/biomes/cinderwaste/hooded-toad-card.luau`, `out/client/ui/codex/biomes/cinderwaste/rimed-moth-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-crawler-card.luau`, `out/client/ui/codex/biomes/cinderwaste/sunken-wisp-card.luau`, `out/client/ui/codex/biomes/copperdowns/brittle-brute-card.luau`, `out/client/ui/codex/biomes/copperdowns/hooded-harrier-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

