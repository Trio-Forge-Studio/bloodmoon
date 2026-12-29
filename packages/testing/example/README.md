# Specs that run in Roblox Studio

To try `packages/testing/luau/studio.luau` and `packages/testing/src/studio.blood` by hand, on Windows, with Studio logged in. In the folder of the repository:

```sh
npm install --prefix packages/testing/example --no-package-lock --legacy-peer-deps
blood build bloodmoon.main --dev -o bloodmoon.exe && node apps/bloodmoon-luau/build.mjs bloodmoon-luau.exe
./bloodmoon.exe test --roblox -p packages/testing/example
```

These have to fail, as they show what goes wrong:

| File | What fails |
|---|---|
| `loads_broken` | The file itself: a module that it imports is broken |
| `loop` | The two tests that never end, after about 10 seconds each. The other three pass |
| `old` | "fails". One more is skipped |
| `wrong` | All but "is right after all that", each with a message of its own and its line of TypeScript |

All others pass. The last lines: 4 failed, 7 passed, 11 total files; 9 failed, 1 skipped, 24 passed, 34 total tests. Without `--roblox` no Studio
starts, 10 files are skipped, and `plain` passes. `fresh_a` and `fresh_b` are the same, and one of them runs after what the other has left behind.
