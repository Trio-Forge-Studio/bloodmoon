# What Bloodmoon refuses in the benchmark game

Each file is a reduction of code in `game/` that stock roblox-ts 3.0.0-dev-d850993 compiles without
a problem (`node tests/reference/roblox-ts/diagnose.mjs FILE` prints nothing). Compile one in a project that has the
`@rbxts` packages, for example as `src/client/a.ts` of a copy of `work/small/plain/bloodmoon`.

| Case | Bloodmoon 555a06c | 7b315d8 |
|---|---|---|
| 01 return-type inference | TS2322 | passes |
| 02 contextual `new Map` | TS2322, TS7006 | passes |
| 03 class type parameter default | TS2558, TS7006 | passes |
| 04 mapped type indexed by a type parameter | TS2536 | passes |
| 05 rest of an indexed type | TS2370, TS2488 | TS2344, TS2370, TS2339, TS2345, TS2488 (case widened) |
| 06 `object` is `defined` | TS2769 | passes |
| 07 `T \| T` | TS2322 | passes |
| 08 aliased condition in a closure | TS2339 | passes |
| 09 generic JSX component | TS2322 | passes |
| 10 `new Promise` contextual type | TS2322 | passes |
| 11 inference into a recursive union | — | **crash**: stack overflow (SIGSEGV) |
| 12 constraint in a conditional's true branch | — | TS2344 |

On the small game, 7b315d8 crashes on 11 (every `{list.map(x => <frame />)}` JSX child does it,
since `React.ReactNode` is a recursive union). With those calls given `<React.ReactNode>` in a copy,
it reports 5 errors in 2 files (05 and 12), against 113 in 29 files at 1276050.
