# Benchmark results, 2026-12-24

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 2.91 / 2.84 / 4.56; at the end: 1.02 / 1.96 / 2.71. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Leaf edited wall | CPU | Hub, body wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| small | plain | roblox-ts 3.0.0-dev-d850993 | 4.95 | 8.69 | 12.0 | 22.4 | — | 0.98 | 6.75 | — | 6.1% | reference |
| small | plain | roblox-ts 3.0.0-dev-68648b0 | 5.43 | 10.1 | 12.4 | 22.9 | — | 0.91 | 6.80 | — | 7.6% | reference |
| small | plain | Bloodmoon | 0.34 | 0.43 | 0.33 | 0.42 | — | 0.32 | 0.27 | — | 0.2% | 197 identical, 0 different, 0 missing |
| small | plain | rbxts-rs 0.1.7 | 0.34 | 0.63 | 0.62 | 1.30 | — | 0.30 | 0.59 | — | 0.7% | 189 identical, 8 different (8 jsx-order), 0 missing |
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 6.16 | 10.8 | 20.2 | 36.2 | — | 1.42 | 13.0 | — | 11.4% | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | 5.83 | 10.9 | 21.7 | 36.8 | — | 1.47 | 14.0 | — | 7.3% | reference |
| medium | plain | Bloodmoon | 0.60 | 0.67 | 0.58 | 0.68 | — | 0.46 | 0.41 | — | 0.3% | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.7 | 0.42 | 1.00 | 1.19 | 2.81 | — | 0.34 | 0.91 | — | 0.8% | 563 identical, 33 different (33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 3086c73e081fec9d7449124f4f95e6e3f3778fc8, branch watch-linux, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-24T09:46:59.608Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |

## Size: small

Source files: plain 195. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 53 files and in all by 134.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 4.95 (4.68–5.24) | 8.69 (8.21–9.63) | 314 (310–327) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 12.0 (11.4–12.7) | 22.4 (21.0–25.8) | 402 (395–428) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 5.43 (4.43–6.28) | 10.1 (7.77–12.6) | 315 (311–316) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 12.4 (10.8–12.7) | 22.9 (20.8–23.5) | 409 (395–422) | reference |
| Bloodmoon | Leaf edited | 0.34 (0.30–0.57) | 0.43 (0.34–0.61) | 78 (77–79) | 197 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 0.33 (0.29–0.39) | 0.42 (0.34–0.46) | 76 (47–78) | 197 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.34 (0.25–0.48) | 0.63 (0.48–0.99) | 53 (52–53) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 0.62 (0.46–0.82) | 1.30 (1.02–1.40) | 78 (78–79) | 189 identical, 8 different (8 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 1.82 s of CPU: 6.1% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 0.98 (0.87–1.49) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 6.75 (5.37–7.41) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 2.28 s of CPU: 7.6% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 0.91 (0.88–1.71) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 6.80 (6.48–7.85) |  |
| Bloodmoon | none, for 30 s | — | 0.06 s of CPU: 0.2% of one core |
| Bloodmoon | leaf | 0.32 (0.30–0.47) |  |
| Bloodmoon | hub, body | 0.27 (0.25–0.33) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.21 s of CPU: 0.7% of one core |
| rbxts-rs 0.1.7 | leaf | 0.30 (0.20–0.55) |  |
| rbxts-rs 0.1.7 | hub, body | 0.59 (0.46–0.89) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/components/item-tooltip.luau`, `out/client/ui/components/tabs.luau`, `out/client/ui/screens/codex-screen.luau`, `out/client/ui/screens/inventory-screen.luau`, `out/client/ui/screens/quest-log.luau`, `out/client/ui/screens/results-screen.luau`, `out/client/ui/screens/settings-screen.luau`, `out/client/ui/screens/shop-screen.luau`

rbxts-rs 0.1.7 in Lune: server started, client started.

## Size: medium

Source files: plain 594. Leaf edited: `server/components/generated.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 533.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 6.16 (5.78–6.98) | 10.8 (10.5–14.0) | 342 (334–350) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 20.2 (19.5–24.3) | 36.2 (35.3–43.9) | 476 (465–508) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 5.83 (5.42–6.22) | 10.9 (9.50–12.3) | 347 (332–351) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 21.7 (18.0–23.0) | 36.8 (31.8–41.8) | 467 (464–477) | reference |
| Bloodmoon | Leaf edited | 0.60 (0.47–0.93) | 0.67 (0.59–1.09) | 86 (84–87) | 596 identical, 0 different, 0 missing |
| Bloodmoon | Hub, body | 0.58 (0.52–0.71) | 0.68 (0.56–0.91) | 86 (84–86) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.42 (0.33–1.07) | 1.00 (0.73–1.90) | 69 (68–71) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 1.19 (0.98–2.05) | 2.81 (2.28–4.27) | 110 (110–111) | 563 identical, 33 different (33 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | none, for 30 s | — | 3.43 s of CPU: 11.4% of one core |
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.42 (1.17–2.02) |  |
| roblox-ts 3.0.0-dev-d850993 | hub, body | 13.0 (11.8–18.0) |  |
| roblox-ts 3.0.0-dev-68648b0 | none, for 30 s | — | 2.20 s of CPU: 7.3% of one core |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.47 (1.18–1.69) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub, body | 14.0 (11.4–15.8) |  |
| Bloodmoon | none, for 30 s | — | 0.08 s of CPU: 0.3% of one core |
| Bloodmoon | leaf | 0.46 (0.41–1.11) |  |
| Bloodmoon | hub, body | 0.41 (0.39–0.57) |  |
| rbxts-rs 0.1.7 | none, for 30 s | — | 0.25 s of CPU: 0.8% of one core |
| rbxts-rs 0.1.7 | leaf | 0.34 (0.31–0.84) |  |
| rbxts-rs 0.1.7 | hub, body | 0.91 (0.81–1.18) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon in Lune: server started, client started.

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

