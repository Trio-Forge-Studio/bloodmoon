# Benchmark results, 2026-12-23

Machine: VPS (shared), Debian GNU/Linux 13 (trixie), AMD EPYC Processor (with IBPB), 8 logical CPUs, 23 GiB. 5 shared cores: other tenants and agents run on the same machine, so times move with their load.

Load average at the start: 4.94 / 4.70 / 4.70; at the end: 3.03 / 3.81 / 4.35. Each timed build also records the one-minute load when it started (in the JSON).

Runs: 1 of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.

## Versions

| Compiler | Versions |
|---|---|
| roblox-ts 3.0.0-dev-d850993 | roblox-ts 3.0.0-dev-d850993, typescript 5.9.3, node v26.14.0, rbxts-transformer-flamework 1.3.2 |
| roblox-ts 3.0.0 | roblox-ts 3.0.0, typescript 5.5.3, node v26.14.0, rbxts-transformer-flamework 1.3.2, @flamework-experimental/transformer 2.0.0-beta.1 |
| Bloodmoon | commit 12760501d8ec804c6070d49ac6f1f09ade45977a, dirty false, blood blood 0.0.19 (#5e13f0cd, store vintage #c0ae8ad1), profile blood build --release, built 2026-12-23T22:45:25.003Z |
| rbxts-rs 0.1.7 | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, profile release (cargo install, fat LTO) |
| flamework-rs 0.1.5 (rbxtsc-fw) | rbxts-rs-version 0.1.7, rbxts-rs-commit 06435370abc5eeb1f414aba9e801a981509f1f2e, rbxts-rs-dirty false, tsrs-commit 804f6f6f8011a39796500281a5d368b97497a880, roblox-ts-version 3.0.0, plugin flamework 2.0.0-beta.1, flamework-rs-version 0.1.5, profile release (cargo install, fat LTO) |

## Size: small

Source files: plain 195, flamework-v1 184, flamework-v2 184. Leaf edited: `client/controllers/combat-controller.ts`. Hub edited: `shared/types/ids.ts`, imported directly by 53 files and in all by 126.

### plain

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 12.9 (12.9–12.9) | 24.4 (24.4–24.4) | 412 (412–412) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 5.53 (5.53–5.53) | 11.0 (11.0–11.0) | 315 (315–315) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 5.81 (5.81–5.81) | 9.99 (9.99–9.99) | 315 (315–315) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 11.8 (11.8–11.8) | 22.6 (22.6–22.6) | 401 (401–401) | reference |
| roblox-ts 3.0.0 | Full build | 15.2 (15.2–15.2) | 29.5 (29.5–29.5) | 418 (418–418) | reference |
| roblox-ts 3.0.0 | No change | 5.26 (5.26–5.26) | 8.99 (8.99–8.99) | 304 (304–304) | reference |
| roblox-ts 3.0.0 | Leaf edited | 4.80 (4.80–4.80) | 9.68 (9.68–9.68) | 309 (309–309) | reference |
| roblox-ts 3.0.0 | Hub edited | 10.3 (10.3–10.3) | 20.1 (20.1–20.1) | 386 (386–386) | reference |
| Bloodmoon | Full build | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| Bloodmoon | No change | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| Bloodmoon | Leaf edited | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| Bloodmoon | Hub edited | not a time | — | — | **incomplete**: exit 1, problems in 29 files, 0 Luau files written |
| rbxts-rs 0.1.7 | Full build | 0.92 (0.92–0.92) | 1.98 (1.98–1.98) | 82 (82–82) | **differs**: 51 identical, 144 different, 2 missing, 3 extra |
| rbxts-rs 0.1.7 | No change | 0.29 (0.29–0.29) | 0.47 (0.47–0.47) | 48 (48–48) | **differs**: 51 identical, 144 different, 2 missing, 3 extra |
| rbxts-rs 0.1.7 | Leaf edited | 0.27 (0.27–0.27) | 0.49 (0.49–0.49) | 54 (54–54) | **differs**: 51 identical, 144 different, 2 missing, 3 extra |
| rbxts-rs 0.1.7 | Hub edited | 0.78 (0.78–0.78) | 1.58 (1.58–1.58) | 78 (78–78) | **differs**: 51 identical, 144 different, 2 missing, 3 extra |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0 in Lune: server started, client started.

Bloodmoon did not complete. Files with problems: 29. First problems:

```
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/lifecycle.ts:50:18: error TS2769: No overload matches this call. Overload 1 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => value is OnTick & object): (OnTick & object)[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'. Overload 2 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => boolean | undefined): object[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/lifecycle.ts:51:80: error TS7006: Parameter 'p' implicitly has an 'any' type.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/lifecycle.ts:53:21: error TS2769: No overload matches this call. Overload 1 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => value is OnRender & object): (OnRender & object)[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'. Overload 2 of 2, '(this: readonly defined[], callback: (value: object, index: number, array: readonly object[]) => boolean | undefined): object[]', gave the following error. The 'this' context of type 'readonly object[]' is not assignable to method's 'this' of type 'readonly defined[]'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/lifecycle.ts:54:89: error TS7006: Parameter 'p' implicitly has an 'any' type.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/util/state-machine.ts:14:32: error TS2558: Expected 2 type arguments, but got 1.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/client/ui/screens/inventory-screen.tsx:114:44: error TS2322: Type '(value: "weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")) => void' is not assignable to type '(id: string) => void'. Types of parameters 'value' and 'id' are incompatible. Type 'string' is not assignable to type '"weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:22:14: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:24:33: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:25:58: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/plain/bloodmoon/src/shared/domain/inventory/equipment.ts:26:47: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
```

Bloodmoon in Lune: server failed (no script ran), client failed (no script ran).

rbxts-rs 0.1.7: files that differ from its reference: `out/client/components/nameplate.luau`, `out/client/controllers/camera-controller.luau`, `out/client/controllers/combat-controller.luau`, `out/client/controllers/data-controller.luau`, `out/client/controllers/input-controller.luau`, `out/client/controllers/inventory-controller.luau`, `out/client/controllers/notification-controller.luau`, `out/client/controllers/quest-controller.luau`, `out/client/controllers/round-controller.luau`, `out/client/controllers/settings-controller.luau`, `out/client/controllers/shop-controller.luau`, `out/client/controllers/sound-controller.luau`, `out/client/controllers/ui-controller.luau`, `out/client/effects/enemy-health-billboard.luau`, `out/client/effects/nameplate-billboard.luau`, …

rbxts-rs 0.1.7 in Lune: server started, client started.

### flamework-v1

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0-dev-d850993 | Full build | 25.2 (25.2–25.2) | 50.6 (50.6–50.6) | 671 (671–671) | reference |
| roblox-ts 3.0.0-dev-d850993 | No change | 8.43 (8.43–8.43) | 14.2 (14.2–14.2) | 422 (422–422) | reference |
| roblox-ts 3.0.0-dev-d850993 | Leaf edited | 9.16 (9.16–9.16) | 16.0 (16.0–16.0) | 449 (449–449) | reference |
| roblox-ts 3.0.0-dev-d850993 | Hub edited | 19.7 (19.7–19.7) | 38.4 (38.4–38.4) | 648 (648–648) | reference |
| roblox-ts 3.0.0 | Full build | 21.0 (21.0–21.0) | 41.4 (41.4–41.4) | 699 (699–699) | reference |
| roblox-ts 3.0.0 | No change | 7.48 (7.48–7.48) | 13.8 (13.8–13.8) | 419 (419–419) | reference |
| roblox-ts 3.0.0 | Leaf edited | 7.41 (7.41–7.41) | 14.1 (14.1–14.1) | 449 (449–449) | reference |
| roblox-ts 3.0.0 | Hub edited | 21.1 (21.1–21.1) | 43.2 (43.2–43.2) | 667 (667–667) | reference |
| Bloodmoon | Full build | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |
| Bloodmoon | No change | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |
| Bloodmoon | Leaf edited | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |
| Bloodmoon | Hub edited | not a time | — | — | **incomplete**: exit 1, problems in 28 files, 0 Luau files written |

roblox-ts 3.0.0-dev-d850993 in Lune: server started, client started.

roblox-ts 3.0.0 in Lune: server started, client started.

Bloodmoon did not complete. Files with problems: 28. First problems:

```
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/config/abilities.ts:59:77: error TS2345: Argument of type '(string & { readonly _abilityId: never; } | AbilityDefinition)[][]' is not assignable to parameter of type 'readonly readonly [unknown, unknown][]'. Types of property 'move' are incompatible. Type '{ (this: readonly defined[], f: number, e: number, t: number, a2: (string & { readonly _abilityId: never; } | AbilityDefinition)[][]): (string & { readonly _abilityId: never; } | AbilityDefinition)[][]; (this: defined[], f: number, e: number, t: number, a2?: (string & { readonly _abilityId: never; } | AbilityDefinition)[][]): (string & { readonly _abilityId: never; } | AbilityDefinition)[][]; }' is not assignable to type '{ (this: readonly defined[], f: number, e: number, t: number, a2: readonly [unknown, unknown][]): readonly [unknown, unknown][]; (this: defined[], f: number, e: number, t: number, a2?: readonly [unknown, unknown][]): readonly [unknown, unknown][]; }'. Types of parameters 'a2' and 'a2' are incompatible. Type 'readonly [unknown, unknown][]' is not assignable to type '(string & { readonly _abilityId: never; } | AbilityDefinition)[][]'. The type 'readonly [unknown, unknown]' is 'readonly' and cannot be assigned to the mutable type '(string & { readonly _abilityId: never; } | AbilityDefinition)[]'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/config/quests.ts:96:2: error TS2345: Argument of type '(string & { readonly _questId: never; } | QuestDefinition)[][]' is not assignable to parameter of type 'readonly readonly [unknown, unknown][]'. Types of property 'move' are incompatible. Type '{ (this: readonly defined[], f: number, e: number, t: number, a2: (string & { readonly _questId: never; } | QuestDefinition)[][]): (string & { readonly _questId: never; } | QuestDefinition)[][]; (this: defined[], f: number, e: number, t: number, a2?: (string & { readonly _questId: never; } | QuestDefinition)[][]): (string & { readonly _questId: never; } | QuestDefinition)[][]; }' is not assignable to type '{ (this: readonly defined[], f: number, e: number, t: number, a2: readonly [unknown, unknown][]): readonly [unknown, unknown][]; (this: defined[], f: number, e: number, t: number, a2?: readonly [unknown, unknown][]): readonly [unknown, unknown][]; }'. Types of parameters 'a2' and 'a2' are incompatible. Type 'readonly [unknown, unknown][]' is not assignable to type '(string & { readonly _questId: never; } | QuestDefinition)[][]'. The type 'readonly [unknown, unknown]' is 'readonly' and cannot be assigned to the mutable type '(string & { readonly _questId: never; } | QuestDefinition)[]'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/util/promise.ts:21:2: error TS2322: Type 'Promise<T | T>' is not assignable to type 'Promise<T>'. Type 'T | T' is not assignable to type 'T'. 'T' could be instantiated with an arbitrary type which could be unrelated to 'T | T'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/util/state-machine.ts:14:32: error TS2558: Expected 2 type arguments, but got 1.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/client/ui/screens/inventory-screen.tsx:114:44: error TS2322: Type '(value: "weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")) => void' is not assignable to type '(id: string) => void'. Types of parameters 'value' and 'id' are incompatible. Type 'string' is not assignable to type '"weapon" | "armor" | "consumable" | "material" | "all" | ((prevState: "weapon" | "armor" | "consumable" | "material" | "all") => "weapon" | "armor" | "consumable" | "material" | "all")'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:22:14: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:24:33: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:25:58: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/domain/inventory/equipment.ts:26:47: error TS2322: Type 'Err<string>' is not assignable to type 'Ok<{ readonly equipment: { readonly weapon?: number & { readonly _slotKey: never; } | undefined; readonly head?: number & { readonly _slotKey: never; } | undefined; readonly body?: number & { readonly _slotKey: never; } | undefined; readonly trinket?: number & { readonly _slotKey: never; } | undefined; }; }> | Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'Err<string>' is not assignable to type 'Err<"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped">'. Type 'string' is not assignable to type '"level-too-low" | "no-such-stack" | "not-equippable" | "already-equipped"'.
/home/hezaerd/.t3/worktrees/bloodmoon/benchmark-game-ee9685a0aeb68113/benchmark/work/small/flamework-v1/bloodmoon/src/shared/config/rarity.ts:3:14: error TS2322: Type 'Map<Rarity, { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }>' is not assignable to type 'ReadonlyMap<Rarity, RarityStyle>'. Types of property 'forEach' are incompatible. Type '(this: ReadonlyMap<Rarity, { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }>, callbackfn: (value: { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }, key: Rarity, self: Map<Rarity, { name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }>) => void) => void' is not assignable to type '(this: ReadonlyMap<Rarity, RarityStyle>, callbackfn: (value: RarityStyle, key: Rarity, self: ReadonlyMap<Rarity, RarityStyle>) => void) => void'. Types of parameters 'callbackfn' and 'callbackfn' are incompatible. Types of parameters 'value' and 'value' are incompatible. Type '{ name: string; label: string; color: Color3; weight: number; sellMultiplier: number; }' is not assignable to type 'RarityStyle'. Types of property 'name' are incompatible. Type 'string' is not assignable to type '"common" | "uncommon" | "rare" | "epic" | "legendary"'.
```

Bloodmoon in Lune: server failed (no script ran), client failed (no script ran).

### flamework-v2

| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |
|---|---|---|---|---|---|
| roblox-ts 3.0.0 | Full build | 23.8 (23.8–23.8) | 47.6 (47.6–47.6) | 673 (673–673) | reference |
| roblox-ts 3.0.0 | No change | 9.02 (9.02–9.02) | 17.1 (17.1–17.1) | 426 (426–426) | reference |
| roblox-ts 3.0.0 | Leaf edited | 7.61 (7.61–7.61) | 13.8 (13.8–13.8) | 442 (442–442) | reference |
| roblox-ts 3.0.0 | Hub edited | 23.3 (23.3–23.3) | 46.1 (46.1–46.1) | 653 (653–653) | reference |
| flamework-rs 0.1.5 (rbxtsc-fw) | Full build | 1.11 (1.11–1.11) | 2.07 (2.07–2.07) | 87 (87–87) | **differs**: 43 identical, 142 different, 2 missing, 3 extra |
| flamework-rs 0.1.5 (rbxtsc-fw) | No change | 0.25 (0.25–0.25) | 0.46 (0.46–0.46) | 51 (51–51) | **differs**: 43 identical, 142 different, 2 missing, 3 extra |
| flamework-rs 0.1.5 (rbxtsc-fw) | Leaf edited | 0.56 (0.56–0.56) | 0.82 (0.82–0.82) | 56 (56–56) | **differs**: 43 identical, 142 different, 2 missing, 3 extra |
| flamework-rs 0.1.5 (rbxtsc-fw) | Hub edited | 1.19 (1.19–1.19) | 3.88 (3.88–3.88) | 83 (83–83) | **differs**: 43 identical, 142 different, 2 missing, 3 extra |

roblox-ts 3.0.0 in Lune: server started, client started.

flamework-rs 0.1.5 (rbxtsc-fw): files that differ from its reference: `out/client/controllers/camera-controller.luau`, `out/client/controllers/combat-controller.luau`, `out/client/controllers/data-controller.luau`, `out/client/controllers/input-controller.luau`, `out/client/controllers/inventory-controller.luau`, `out/client/controllers/notification-controller.luau`, `out/client/controllers/quest-controller.luau`, `out/client/controllers/round-controller.luau`, `out/client/controllers/settings-controller.luau`, `out/client/controllers/shop-controller.luau`, `out/client/controllers/sound-controller.luau`, `out/client/controllers/ui-controller.luau`, `out/client/effects/enemy-health-billboard.luau`, `out/client/effects/nameplate-billboard.luau`, `out/client/network.luau`, …

flamework-rs 0.1.5 (rbxtsc-fw) in Lune: server started, client started.

