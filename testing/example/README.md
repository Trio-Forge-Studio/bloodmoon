# Specs that run in Roblox Studio

To try `testing/luau/studio.luau` and `testing/studio.blood` by hand, on Windows, with Studio logged in. In the folder of the repository:

```sh
npm install --prefix testing/example --no-package-lock --legacy-peer-deps
blood build --dev -o bloodmoon.exe && node machine/build.mjs bloodmoon-luau.exe
./bloodmoon.exe test --roblox -p testing/example
```

These have to fail, as they show what goes wrong:

| File | What fails |
|---|---|
| `loads_broken` | The file itself: a module that it imports is broken |
| `loop` | The two tests that never end, after about 10 seconds each. The other three pass |
| `old` | "fails". One more is skipped |
| `wrong` | All but "is right after all that", each with a message of its own and its line of TypeScript |

All others pass. `fresh_a` and `fresh_b` are the same, and one of them runs after what the other has left behind.
