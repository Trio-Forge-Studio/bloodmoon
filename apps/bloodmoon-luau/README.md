# The Luau machine

Roblox's own Luau, which runs the specs of `bloodmoon test`, as a small program apart: `bloodmoon-luau`.

```sh
node apps/bloodmoon-luau/build.mjs            # Luau and shim.cpp as one library, in apps/bloodmoon-luau/lib
cd apps/bloodmoon-luau && blood test          # the functions of the door, and what `host` gives a program
node apps/bloodmoon-luau/build.mjs OUT        # the library, then the program as OUT, as it goes into an npm package
node apps/bloodmoon-luau/try.mjs              # all of it, with times, and which libraries the program asks for
```

It needs what Bloodmoon needs: Blood, and Clang 16 or newer, named in `BLOOD_CC` or found as `clang`; on Linux also the package
`libstdc++-dev`. `bloodmoon-luau SCRIPT [FILE]` runs a Luau file, which finds what the
other file says with `host.read("job")`. `require` takes a path from the file that asks: `"./name"`, `"../name"`, and `"@self/name"` in an `init.luau`.
The Luau of `packages/testing/luau` is in the program, as `own/host.luau` and so on. The tests of that Luau run in it too:
`bloodmoon-luau packages/testing/luau/tests/run.luau`.

| Where | What |
|---|---|
| `src/machine.blood` | The door: `open`, `close`, `give`, `seal`, `load`, `run`, `told`, and the text of an error in what `run` and `load` give. Its top lists what a program finds in `host` |
| `src/main.blood` | The program |
| `build.mjs`, `try.mjs` | What compiles the C++ and puts the Luau of `packages/testing/luau` in, and what tries the whole |
| `src/scenes.blood` | `host.layout` and `host.solve`: places and sizes, by `packages/layout`, whose source and fonts `build.mjs` copies in |
| `shim.cpp` | The only C++ of ours. No exception of Luau leaves it, and it never calls Blood |
| `luau/` | Luau 0.751 as Roblox publishes it, commit 658989e, MIT: `LICENSE.txt` and `lua_LICENSE.txt` |

**Why apart.** A program with C++ in it takes the long way through Blood: a development build of Bloodmoon after one edit went from
16 to 143 seconds with Luau linked in. Bloodmoon's own build does not look into this folder, because it has a `package.blood` of its own, and
neither do `blood check`, `blood lint` and `blood test` at the top. Run them here after a change here.

**Why a script compiles the C++.** Blood can, with `c_sources`, but then most of Luau is compiled again on every build, as Blood keeps no object
of a source that includes `<string>` or the like; and on Windows the program would ask for `MSVCP140.dll` and `VCRUNTIME140.dll`, which not
every machine has. The script keeps its objects, and makes them so that the program brings its C++ library along. It runs on glibc 2.34 or
newer when it is built on Ubuntu 22.04, and on every x86-64 processor.

## Taking a newer Luau

Never change a file in `luau/`. From a clone of [luau-lang/luau](https://github.com/luau-lang/luau) at the new tag, take `include` and
`src` of `VM`, `Compiler`, `Ast`, `Bytecode` and `Common`, and the two licenses. Left out are the type checker, native code and the tools,
which are in other folders, and the files of these five that nothing here includes or needs: printing Luau and bytecode, graphs of bytecode,
tracing of time. `build.mjs` takes every `.cpp` there is. Then `node apps/bloodmoon-luau/try.mjs`, and the version in this file and in
`THIRD_PARTY_NOTICES.md`.
