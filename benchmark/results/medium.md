# Benchmark results, 2026-12-25

Machine: a shared virtual server, Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. Quiet during the series: other programs used 0.25 cores before it, 0.47 at most during the counted builds of one compiler in one scenario, and 0.25 after it, by the kernel's count. A build during which they used more than 0.5 does not count and was made again: 33 of 274.

Load average at the start: 1.04 / 1.95 / 2.33; when a build started: 1.65 to 3.98; at the end: 1.80 / 2.22 / 2.32. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

Builds that did not count and were made again, as other programs were at work: roblox-ts 3.0.0-dev-d850993 7 of 62, roblox-ts 3.0.0-dev-68648b0 16 of 92, Bloodmoon 0.1.0-alpha.2 5 of 55, Bloodmoon 0.1.0-alpha.2 --cores 1 0 of 10, rbxts-rs 0.1.7 1 of 26, flamework-rs 0.1.5 (rbxtsc-fw) 4 of 29.

One fixed program, Bloodmoon 3871d9f74238948a355ac601b1e0e3185341e8c9, built the plain medium game in turns with the rest: 0.84 s (the beginning), 0.89 s (medium, before hub), 0.82 s (the end). The machine kept its speed: from its fastest to its slowest it took 8.0% of wall and 7.7% of CPU time more. Times of another series are not to be compared with these.

## Summary

Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.

| Size | Variant | Compiler | Full build wall | CPU | No change wall | CPU | Leaf edited wall | CPU | Hub, body wall | CPU | Hub, type wall | CPU | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| medium | plain | roblox-ts 3.0.0-dev-d850993 | 9.14 | 15.4 | 2.51 | 4.45 | 2.76 | 4.76 | 9.16 | 15.5 | 9.08 | 15.2 | 480 | — | — | — | — | reference |
| medium | plain | roblox-ts 3.0.0-dev-68648b0 | 9.25 | 15.6 | 2.59 | 4.44 | 2.82 | 4.86 | 9.25 | 15.8 | 9.22 | 15.4 | 475 | — | — | — | — | reference |
| medium | plain | Bloodmoon 0.1.0-alpha.2 | 0.89 | 0.90 | 0.02 | 0.03 | 0.21 | 0.22 | 0.19 | 0.20 | 0.75 | 0.77 | 119 | — | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | Bloodmoon 0.1.0-alpha.2 --cores 1 | 0.94 | 0.95 | — | — | — | — | — | — | — | — | 120 | — | — | — | — | 596 identical, 0 different, 0 missing |
| medium | plain | rbxts-rs 0.1.7 | 0.52 | 1.24 | 0.21 | 0.40 | 0.20 | 0.38 | 0.46 | 1.04 | 0.45 | 1.01 | 112 | — | — | — | — | 563 identical, 33 different (33 jsx-order), 0 missing |
| medium | flamework-v1 | roblox-ts 3.0.0-dev-d850993 | 15.5 | 27.3 | 3.85 | 6.55 | 4.36 | 7.51 | 14.3 | 25.7 | 14.7 | 25.5 | 798 | — | — | — | — | reference |
| medium | flamework-v1 | roblox-ts 3.0.0-dev-68648b0 | 15.5 | 27.2 | 3.96 | 6.76 | 4.34 | 7.44 | 14.9 | 26.7 | 14.0 | 24.6 | 806 | — | — | — | — | reference |
| medium | flamework-v1 | Bloodmoon 0.1.0-alpha.2 | 1.17 | 1.18 | 0.02 | 0.03 | 0.93 | 0.94 | 0.91 | 0.91 | 1.40 | 1.40 | 127 | — | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v1 | Bloodmoon 0.1.0-alpha.2 --cores 1 | 1.17 | 1.18 | — | — | — | — | — | — | — | — | 128 | — | — | — | — | 585 identical, 0 different, 0 missing |
| medium | flamework-v2 | roblox-ts 3.0.0-dev-68648b0 | 16.5 | 29.7 | 3.85 | 6.61 | 4.50 | 7.87 | 15.0 | 26.7 | 14.5 | 25.5 | 801 | — | — | — | — | reference |
| medium | flamework-v2 | flamework-rs 0.1.5 (rbxtsc-fw) | 0.65 | 1.50 | 0.20 | 0.45 | 0.21 | 0.39 | 0.53 | 1.14 | 0.59 | 1.29 | 117 | — | — | — | — | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon 0.1.0-alpha.2 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.2 from npm, commit 8d334f5356b69a9980c92a77a875e0e4b9a3d15c |
| Bloodmoon 0.1.0-alpha.2 --cores 1 | package @rofoundry/bloodmoon-linux-x64@0.1.0-alpha.2 from npm, commit 8d334f5356b69a9980c92a77a875e0e4b9a3d15c |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: medium

Source files: plain 594, flamework-v1 583, flamework-v2 583. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited (its body, and in "Hub, type" its types too): `shared/types/ids.ts`, imported directly by 153 files and in all by 523.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 9.14 (8.64–10.3) | 15.4 (14.9–17.6) | 480 (474–501) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 2.51 (2.43–2.69) | 4.45 (4.20–4.70) | 334 (330–336) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 2.76 (2.61–2.81) | 4.76 (4.58–4.90) | 340 (336–344) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 9.16 (8.62–9.62) | 15.5 (14.6–16.8) | 466 (462–468) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 9.08 (8.74–9.13) | 15.2 (14.8–16.0) | 467 (465–475) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 9.25 (9.05–9.84) | 15.6 (15.2–17.0) | 475 (474–480) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 2.59 (2.23–2.81) | 4.44 (3.88–5.00) | 330 (324–335) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 2.82 (2.58–2.94) | 4.86 (4.51–5.07) | 341 (337–345) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 9.25 (8.22–11.1) | 15.8 (14.0–18.0) | 465 (459–473) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 9.22 (8.78–9.56) | 15.4 (15.2–16.2) | 467 (463–469) | reference |
| Bloodmoon 0.1.0-alpha.2 | Full build | 0.89 (0.84–0.97) | 0.90 (0.86–0.97) | 119 (118–119) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | No change | 0.02 (0.02–0.08) | 0.03 (0.03–0.09) | 11 (11–11) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | Leaf edited | 0.21 (0.18–0.23) | 0.22 (0.19–0.24) | 85 (85–90) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | Hub, body | 0.19 (0.17–0.26) | 0.20 (0.19–0.27) | 67 (64–71) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | Hub, type | 0.75 (0.73–0.90) | 0.77 (0.74–0.93) | 119 (117–119) | 596 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 --cores 1 | Full build | 0.94 (0.84–0.94) | 0.95 (0.85–0.95) | 120 (117–120) | 596 identical, 0 different, 0 missing |
| rbxts-rs 0.1.7 | Full build | 0.52 (0.48–0.59) | 1.24 (1.12–1.44) | 112 (111–112) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.21 (0.17–0.29) | 0.40 (0.31–0.62) | 66 (64–67) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.20 (0.18–0.23) | 0.38 (0.35–0.48) | 69 (69–70) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, body | 0.46 (0.44–0.76) | 1.04 (0.98–2.00) | 111 (110–111) | 563 identical, 33 different (33 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub, type | 0.45 (0.43–0.50) | 1.01 (0.96–1.06) | 110 (110–111) | 563 identical, 33 different (33 jsx-order), 0 missing |

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, `out/client/ui/codex/biomes/nightreach/hollow-mauler-card.luau`, …

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 15.5 (14.6–16.0) | 27.3 (26.1–28.2) | 798 (780–820) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 3.85 (3.56–4.00) | 6.55 (6.13–6.87) | 472 (465–481) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 4.36 (4.11–4.70) | 7.51 (7.19–8.23) | 491 (485–492) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, body | 14.3 (14.0–15.6) | 25.7 (24.9–27.4) | 782 (777–795) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub, type | 14.7 (13.7–15.1) | 25.5 (24.5–26.9) | 782 (768–788) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 15.5 (14.9–16.0) | 27.2 (26.4–28.2) | 806 (790–813) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 3.96 (3.74–4.09) | 6.76 (6.34–6.92) | 466 (462–467) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 4.34 (4.06–4.66) | 7.44 (7.05–7.84) | 482 (479–486) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 14.9 (13.5–16.2) | 26.7 (23.8–29.3) | 782 (771–788) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 14.0 (13.8–14.6) | 24.6 (24.1–26.1) | 773 (768–807) | reference |
| Bloodmoon 0.1.0-alpha.2 | Full build | 1.17 (1.15–1.47) | 1.18 (1.17–1.48) | 127 (124–129) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | No change | 0.02 (0.02–0.04) | 0.03 (0.03–0.05) | 11 (11–11) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | Leaf edited | 0.93 (0.83–1.00) | 0.94 (0.86–1.01) | 125 (123–128) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | Hub, body | 0.91 (0.82–1.14) | 0.91 (0.84–1.18) | 124 (123–128) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 | Hub, type | 1.40 (1.33–1.61) | 1.40 (1.35–1.62) | 128 (127–131) | 585 identical, 0 different, 0 missing |
| Bloodmoon 0.1.0-alpha.2 --cores 1 | Full build | 1.17 (1.14–1.28) | 1.18 (1.16–1.29) | 128 (122–128) | 585 identical, 0 different, 0 missing |

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 16.5 (15.5–17.9) | 29.7 (27.0–32.2) | 801 (793–821) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 3.85 (3.71–4.07) | 6.61 (6.30–6.91) | 476 (470–482) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 4.50 (4.29–4.81) | 7.87 (7.43–8.20) | 493 (488–497) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, body | 15.0 (13.7–15.8) | 26.7 (23.8–28.7) | 804 (781–809) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub, type | 14.5 (13.8–15.8) | 25.5 (24.2–29.6) | 793 (769–808) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 0.65 (0.54–0.68) | 1.50 (1.23–1.64) | 117 (116–117) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.20 (0.18–0.35) | 0.45 (0.33–0.58) | 69 (67–70) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.21 (0.21–0.23) | 0.39 (0.36–0.46) | 73 (73–73) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub, body | 0.53 (0.51–0.58) | 1.14 (1.08–1.27) | 116 (115–116) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub, type | 0.59 (0.52–0.81) | 1.29 (1.15–2.00) | 116 (115–116) | 550 identical, 36 different (3 ts7-order, 33 jsx-order), 0 missing |

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/codex/biomes/cinderbasin/lurking-gremlin-card.luau`, `out/client/ui/codex/biomes/cinderbasin/restless-wisp-card.luau`, `out/client/ui/codex/biomes/cinderbasin/spined-warden-card.luau`, `out/client/ui/codex/biomes/hollowshelf/crooked-revenant-card.luau`, `out/client/ui/codex/biomes/hollowshelf/gnarled-crawler-card.luau`, `out/client/ui/codex/biomes/hollowshelf/twitching-leech-card.luau`, `out/client/ui/codex/biomes/ironshelf/burrowing-beetle-card.luau`, `out/client/ui/codex/biomes/ironshelf/feral-shade-card.luau`, `out/client/ui/codex/biomes/ironshelf/restless-wisp-card.luau`, `out/client/ui/codex/biomes/lichenspire/gnarled-beetle-card.luau`, `out/client/ui/codex/biomes/lichenspire/grim-harrier-card.luau`, `out/client/ui/codex/biomes/lichenspire/lurking-serpent-card.luau`, `out/client/ui/codex/biomes/lichenspire/molten-brute-card.luau`, `out/client/ui/codex/biomes/lichenspire/restless-beetle-card.luau`, …

