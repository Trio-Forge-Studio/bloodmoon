# Benchmark results, 2026-12-23

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 3.17 / 2.23 / 2.75; at the end: 1.56 / 2.58 / 2.90. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 5 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0-dev-68648b0 | roblox-ts 3.0.0-dev-68648b0, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 12760501d8ec804c6070d49ac6f1f09ade45977a, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-23T22:45:25.003Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: small

Source files: plain 195, flamework-v1 184, flamework-v2 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 15.3 (13.2–19.4) | 28.4 (23.6–39.4) | 415 (408–448) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 6.70 (4.84–7.01) | 11.5 (8.85–13.2) | 314 (306–319) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 6.24 (4.94–6.85) | 10.5 (8.57–12.3) | 319 (311–336) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 12.5 (11.6–13.7) | 23.0 (20.9–25.9) | 402 (392–404) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 17.3 (14.2–21.0) | 32.7 (27.6–37.7) | 420 (417–444) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 5.71 (4.46–6.69) | 11.3 (8.59–12.7) | 312 (302–318) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 6.33 (5.08–7.89) | 11.6 (9.53–14.5) | 324 (314–334) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 12.6 (10.7–13.1) | 23.7 (20.1–25.9) | 408 (394–421) | reference |
| Bloodmoon | Full build | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| Bloodmoon | No change | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| Bloodmoon | Leaf edited | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| Bloodmoon | Hub edited | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| rbxts-rs 0.1.7 | Full build | 0.99 (0.70–2.03) | 2.53 (1.69–4.86) | 82 (82–82) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | No change | 0.30 (0.25–0.63) | 0.54 (0.50–0.79) | 50 (50–50) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Leaf edited | 0.38 (0.24–1.99) | 0.87 (0.42–4.02) | 53 (53–54) | 189 identical, 8 different (8 jsx-order), 0 missing |
| rbxts-rs 0.1.7 | Hub edited | 0.70 (0.52–1.20) | 1.70 (1.10–2.13) | 79 (78–79) | 189 identical, 8 different (8 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 0.96 (0.81–1.06) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 7.28 (5.85–7.66) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 0.94 (0.86–0.96) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 6.09 (5.21–6.46) |  |
| rbxts-rs 0.1.7 | leaf | 0.30 (0.21–0.32) |  |
| rbxts-rs 0.1.7 | hub | 0.75 (0.42–1.08) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon did not complete. Files with problems: 29. First problems:

```
work/small/plain/bloodmoon/src/shared/lifecycle.ts:50:18: error TS2769: No overload matches this call. Overload 1 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => value is OnTick & object): (OnTick & object)[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'. Overload 2 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => boolean | undefined): object[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'.
work/small/plain/bloodmoon/src/shared/lifecycle.ts:51:80: error TS7006: Parameter 'p' implicitly has an 'any' type.
work/small/plain/bloodmoon/src/shared/lifecycle.ts:53:21: error TS2769: No overload matches this call. Overload 1 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => value is OnRender & object): (OnRender & object)[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'. Overload 2 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => boolean | undefined): object[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'.
work/small/plain/bloodmoon/src/shared/lifecycle.ts:54:89: error TS7006: Parameter 'p' implicitly has an 'any' type.
work/small/plain/bloodmoon/src/shared/util/state-machine.ts:14:32: error TS2558: Expected 2 type arguments, but got 1.
work/small/plain/bloodmoon/src/client/ui/screens/inventory-screen.tsx:114:44: error TS2322: Type '(value: "weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")) => void' is not assignable to type '(id: string) => void'. Types of parameters 'value' and 'id' are incompatible. Type 'string' is not assignable to type '"weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")'.
work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:22:14: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:24:33: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:25:58: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:26:47: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
```

Bloodmoon in Lune: server failed (no script ran), client failed (no script ran).

rbxts-rs 0.1.7: files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/ui/components/item-tooltip.luau`, `out/client/ui/components/tabs.luau`, `out/client/ui/screens/codex-screen.luau`, `out/client/ui/screens/inventory-screen.luau`, `out/client/ui/screens/quest-log.luau`, `out/client/ui/screens/results-screen.luau`, `out/client/ui/screens/settings-screen.luau`, `out/client/ui/screens/shop-screen.luau`

rbxts-rs 0.1.7 in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 22.3 (21.8–27.0) | 41.9 (41.1–50.8) | 676 (674–692) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 8.37 (7.78–10.1) | 15.9 (13.9–19.8) | 434 (417–436) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 9.19 (8.12–11.2) | 17.3 (14.8–20.4) | 437 (432–447) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 21.3 (20.2–23.0) | 41.3 (39.2–45.3) | 663 (642–688) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Full build | 25.2 (20.7–29.1) | 47.7 (40.3–60.6) | 685 (677–719) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 8.22 (7.97–10.4) | 15.2 (13.8–18.2) | 428 (424–436) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 9.42 (8.60–10.7) | 17.8 (15.5–20.7) | 455 (442–464) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 21.2 (20.2–23.5) | 42.3 (39.6–46.8) | 664 (659–691) | reference |
| Bloodmoon | Full build | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |
| Bloodmoon | No change | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |
| Bloodmoon | Leaf edited | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |
| Bloodmoon | Hub edited | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | leaf | 1.13 (0.98–1.43) |  |
| roblox-ts 3.0.0-dev-d850993 | hub | 10.5 (9.62–13.6) |  |
| roblox-ts 3.0.0-dev-68648b0 | leaf | 0.94 (0.92–1.73) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 9.27 (9.07–11.0) |  |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

Bloodmoon did not complete. Files with problems: 28. First problems:

```
work/small/flamework-v1/bloodmoon/src/shared/config/abilities.ts:59:77: error TS2345: Argument of type '(string & { readonly _abilityId: never; } | AbilityDefinition)[][]' is not assignable to parameter of type 'readonly readonly [unknown, unknown][]'. Types of property 'move' are incompatible. Type '{ (this: readonly defined[], f: number, e: number, t: number, a2: (string & { readonly _abilityId: never; } | AbilityDefinition)[][]): (string & { readonly _abilityId: never; } | AbilityDefinition)[][]; (this: defined[], f: number, e: number, t: number, a2?: (string & { readonly _abilityId: never; } | AbilityDefinition)[][]): (string & { readonly _abilityId: never; } | AbilityDefinition)[][]; }' is not assignable to type '{ (this: readonly defined[], f: number, e: number, t: number, a2: readonly [unknown, unknown][]): readonly [unknown, unknown][]; (this: defined[], f: number, e: number, t: number, a2?: readonly [unknown, unknown][]): readonly [unknown, unknown][]; }'. Types of parameters 'a2' and 'a2' are incompatible. Type 'readonly [unknown, unknown][]' is not assignable to type '(string & { readonly _abilityId: never; } | AbilityDefinition)[][]'. The type 'readonly [unknown, unknown]' is 'readonly' and cannot be assigned to the mutable type '(string & { readonly _abilityId: never; } | AbilityDefinition)[]'.
work/small/flamework-v1/bloodmoon/src/shared/config/quests.ts:96:2: error TS2345: Argument of type '(string & { readonly _questId: never; } | QuestDefinition)[][]' is not assignable to parameter of type 'readonly readonly [unknown, unknown][]'. Types of property 'move' are incompatible. Type '{ (this: readonly defined[], f: number, e: number, t: number, a2: (string & { readonly _questId: never; } | QuestDefinition)[][]): (string & { readonly _questId: never; } | QuestDefinition)[][]; (this: defined[], f: number, e: number, t: number, a2?: (string & { readonly _questId: never; } | QuestDefinition)[][]): (string & { readonly _questId: never; } | QuestDefinition)[][]; }' is not assignable to type '{ (this: readonly defined[], f: number, e: number, t: number, a2: readonly [unknown, unknown][]): readonly [unknown, unknown][]; (this: defined[], f: number, e: number, t: number, a2?: readonly [unknown, unknown][]): readonly [unknown, unknown][]; }'. Types of parameters 'a2' and 'a2' are incompatible. Type 'readonly [unknown, unknown][]' is not assignable to type '(string & { readonly _questId: never; } | QuestDefinition)[][]'. The type 'readonly [unknown, unknown]' is 'readonly' and cannot be assigned to the mutable type '(string & { readonly _questId: never; } | QuestDefinition)[]'.
work/small/flamework-v1/bloodmoon/src/shared/util/promise.ts:21:2: error TS2322: Type 'Promise<T | T>' is not assignable to type 'Promise<T>'. Type 'T | T' is not assignable to type 'T'. 'T' could be instantiated with an arbitrary type which could be unrelated to 'T | T'.
work/small/flamework-v1/bloodmoon/src/shared/util/state-machine.ts:14:32: error TS2558: Expected 2 type arguments, but got 1.
work/small/flamework-v1/bloodmoon/src/client/ui/screens/inventory-screen.tsx:114:44: error TS2322: Type '(value: "weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")) => void' is not assignable to type '(id: string) => void'. Types of parameters 'value' and 'id' are incompatible. Type 'string' is not assignable to type '"weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")'.
work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:22:14: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:24:33: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:25:58: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:26:47: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
work/small/flamework-v1/bloodmoon/src/shared/config/rarity.ts:3:14: error TS2322: Type 'Map<Rarity, { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }>' is not assignable to type 'ReadonlyMap<Rarity, RarityStyle>'. Types of property 'forEach' are incompatible. Type '(this: ReadonlyMap<Rarity, { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }>, callbackfn: (value: { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }, key: Rarity, self: Map<Rarity, { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }>) => void) => void' is not assignable to type '(this: ReadonlyMap<Rarity, RarityStyle>, callbackfn: (value: RarityStyle, key: Rarity, self: ReadonlyMap<Rarity, RarityStyle>) => void) => void'. Types of parameters 'callbackfn' and 'callbackfn' are incompatible. Types of parameters 'value' and 'value' are incompatible. Type '{ name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }' is not assignable to type 'RarityStyle'. Types of property 'name' are incompatible. Type 'string' is not assignable to type '"common" | "uncommon" | "rare" | "epic" | "legendary"'.
```

Bloodmoon in Lune: server failed (no script ran), client failed (no script ran).

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | Full build | 26.1 (20.3–27.5) | 51.5 (39.9–54.7) | 691 (683–731) | reference |
| roblox-ts 3.0.0-dev-68648b0 | No change | 7.28 (6.74–10.2) | 12.4 (11.6–18.0) | 426 (425–437) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Leaf edited | 8.31 (8.02–9.09) | 15.2 (14.5–17.0) | 454 (444–474) | reference |
| roblox-ts 3.0.0-dev-68648b0 | Hub edited | 22.0 (20.9–23.1) | 43.8 (40.7–44.7) | 658 (629–688) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 1.21 (0.60–1.86) | 2.83 (1.30–4.45) | 87 (87–87) | 176 identical, 11 different (3 ts7-order, 8 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.24 (0.18–0.51) | 0.57 (0.38–0.67) | 52 (52–53) | 176 identical, 11 different (3 ts7-order, 8 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.24 (0.22–0.30) | 0.48 (0.43–0.62) | 56 (56–56) | 176 identical, 11 different (3 ts7-order, 8 jsx-order), 0 missing |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub edited | 0.78 (0.69–1.11) | 1.55 (1.43–2.82) | 84 (84–84) | 176 identical, 11 different (3 ts7-order, 8 jsx-order), 0 missing |

Watch mode, from saving the file to its Luau being written:

| Compiler | Edit | Seconds | Output |
|---|---|---|---|
| roblox-ts 3.0.0-dev-68648b0 | leaf | 1.23 (0.86–3.62) |  |
| roblox-ts 3.0.0-dev-68648b0 | hub | 9.75 (9.22–12.1) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | leaf | 0.41 (0.22–0.58) |  |
| flamework-rs 0.1.5 (rbxtsc-fw) | hub | 0.56 (0.52–0.76) |  |

roblox-ts 3.0.0-dev-68648b0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from roblox-ts 3.0.0-dev-68648b0 only in ways it documents (lib/divergences.mjs): `out/client/network.luau`, `out/client/ui/components/item-tooltip.luau`, `out/client/ui/components/tabs.luau`, `out/client/ui/screens/codex-screen.luau`, `out/client/ui/screens/inventory-screen.luau`, `out/client/ui/screens/quest-log.luau`, `out/client/ui/screens/results-screen.luau`, `out/client/ui/screens/settings-screen.luau`, `out/client/ui/screens/shop-screen.luau`, `out/server/components/hazard.luau`, `out/server/network.luau`

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

