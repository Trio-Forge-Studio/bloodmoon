# Which Luau machine runs the tests

Checked with Luau 0.751 (2026-12-18), Lune 0.11.2 (Luau 0.748 inside), Blood 0.0.22 and clang 19 on Linux x86-64.
"Checked" means a program was run or the source was read; the rest says "I assume".

## Recommendation

**The official Luau, in a small second program: `bloodmoon-luau`, in `apps/bloodmoon-luau/`.** Decided on 2026-12-24. No machine in Blood is planned; what
one would take is kept below. `packages/testing/luau` runs in it, and no longer in Lune.

- It is Roblox's own language code, so a passing test means what it means there. Lune changes errors (below).
- A Blood program that starts Luau, compiles a file and prints its first line takes about 7 ms; Lune 43 ms.
- It adds 0.9 MB to the program. Lune is a second program of 14 MB, which every user would have to install.
- Bloodmoon needs one file of C++ for it, about 330 lines, and the C++ of Luau (52 files) in a package of its own.
- A second program, because linked into Bloodmoon it would slow down every build of everybody: see "What it does to `blood build`".

## Side by side

| | 1. Luau linked in | 2. Lune beside | 3. A machine in Blood |
|---|---|---|---|
| Same language as Roblox | yes, its source | yes, but Lune rewrites some errors | as good as our tests of it |
| Vector3 as Luau's `vector`, with `.Magnitude`, `:Dot()` | yes, checked | `vector` yes, its metatable no | if we write it |
| Our own `typeof` | yes, with a compiler option (below) | yes, by the environment | yes |
| Our own `require`, globals, metatables | yes | yes, `luau.load(code, { environment })` | yes |
| Libraries cannot be changed by a test | yes, `luaL_sandbox` | yes | yes |
| Stop an endless test | yes, checked, `pcall` cannot hold it | only by killing the program | yes |
| Line of an error, traceback | yes | yes, inside a text | yes |
| Coverage | yes, checked, by line | no: nothing in Lune reads it | yes |
| Work | done | done | many months |

## Figures

Processor time of the whole program in milliseconds, the middle of 11 runs (Lune: 15, at another hour). The machine was busy, so the time by
the clock said little: only the order of size counts. Ours has a limit set, as in a run of specs.

| | `luau` | `bloodmoon-luau` | Lune |
|---|---|---|---|
| first line of a one-line file | 9 | 13 | 68 |
| 100 small tests in one file | 10 | 11 | 78 |
| 20 million rounds of simple arithmetic | 1240 | 1350 | 400 |
| tables: 5 rounds of 20 000 items, sorted and walked | 800 | 850 | 790 |
| memory for the first two | 9 MB | 9 MB | 21 MB |

Lune is ahead in plain arithmetic, I assume because it compiles to machine code, which we left out. No spec we ran was slower for it.

The small tests are `describe`, `it` and `expect` written in 20 lines of Luau: adding, `table.concat`, comparing tables, errors caught,
`string.format`. No Roblox world is in them; ours will cost more than the machine does.

Specs as they are, with our stand-ins, one run each: the same Luau of `packages/testing/luau` first in Lune, then in `bloodmoon-luau`. Every test ended the
same, with the same message.

| | Lune | `bloodmoon-luau` |
|---|---|---|
| 100 small tests in ten files | 1.11 s | 0.15 s |
| Prism, 44 tests | 1.58 s | 0.32 s |
| Sentinel, 96 tests | 2.35 s | 0.20 s |
| rust-classes, 87 tests | 0.91 s | 0.15 s |
| Slither, 29 tests, most of it their own work | 11.45 s | 8.41 s |

## 1. Luau linked in

### The spike

A Blood package links `libLuau.{VM,Compiler,Bytecode,Ast,Common}.a` and one `shim.cpp`. All of this ran:

- compile a text and run it; a syntax error comes back as text with its line;
- `print` calls a Blood function, which writes into a Blood buffer;
- an error inside two functions comes back with its message and the traceback, `fails:3 function inner`, and the machine goes on;
- a coroutine asks Blood something, stops, and goes on with the answer, also inside `pcall`. Not inside a `table.sort`
  comparison or a metamethod: Luau says "attempt to yield across metamethod/C-call boundary". So files are read before they are needed;
- `while true do end` is stopped, also inside `pcall`, a coroutine and a `table.sort`;
- `typeof(v)` says `Vector3`, `v.Magnitude` works for a native vector, a wrong member is our error;
- bytecode compiled once and loaded twice, each time with an environment of its own;
- how often each line ran.

### What we learned about Blood and C++

- `c_sources` takes `.cpp` files, with `c_flags: ["-std=c++17", "-O2"]`. The link needs `libs: ["stdc++", "m"]` on Linux.
- Luau raises errors as C++ exceptions (`LUA_USE_LONGJMP` is 0). All are caught inside Luau's `lua_resume` or the shim's
  `catch (...)`. A Blood callback runs above Luau's frames but raises nothing and calls nothing back: no exception meets a Blood frame.
- A callback gets no slice and no growing buffer: only pointers with lengths, and a flat `@repr(C)` context. It must be a
  `@c_fn` that opens `std.Unsafe` and is passed with `@c_symbol`. **Better without one**, also tried: the shim keeps what `print` wrote,
  and Blood takes it when the machine stops. Then our Blood needs no `std.Unsafe` at all.
- `typeof` is a trap: Luau's compiler answers `typeof(x)` itself without looking at ours, unless `disabledBuiltins` names it.

### The door

What came of it is in `apps/bloodmoon-luau/src/machine.blood`: `open(most)`, `close`, `give(name, text)`, `seal`, `load(name, source)`, `run(program, seconds)`,
`told`. `most` is the memory the programs may use. In Luau, a program sees one table, `host`:

| | |
|---|---|
| `tell(text)` | kept until Blood takes it with `told` |
| `read(name)` | what Blood gave under that name, or the file; nil when there is neither |
| `list(folder)` | its names, sorted, those of folders with a `/` at the end; nil when it is none |
| `compile(source)`, `load(bytecode, name, environment)` | compiled once, loaded as often as wanted; an error as `name:line: text` |
| `vector(metatable)` | the metatable of Luau's own vectors |
| `limit(seconds)` | from now on, what runs in a coroutine is stopped after that time; gives why the last one was stopped, and where, or nil |

The program gives each script `require`, and has the Luau of `packages/testing/luau` in it, under `own/`.

The spike had an `ask` that stopped the program until Blood answered. It is gone: a Luau program can only stop where no C function is
below it, so not in a metamethod or a `table.sort`, and files are all that the host asks for.

The part worth keeping as it is, the stop. A paused coroutine is not an error, so `pcall` never hears of it:

```cpp
static void interrupt(lua_State* L, int gc) // Luau calls it at every loop, call and step of a pattern
{
    Machine* m = machine(L);
    if (gc >= 0 || m->deadline == 0 || lua_clock() < m->deadline)
        return;                             // during a collection nothing may be raised
    if (lua_isyieldable(L))
        lua_break(L);                       // lua_resume gives LUA_BREAK; the frames stay for the traceback
    else
        luaL_error(L, "took too long");     // leaves the C function (table.sort); the next call here pauses
}
```

One long call inside C (`string.rep` of a huge size) is not interrupted.

The clock is read at every 64th call. At each one, a loop of 100 million empty steps took 7.8 s instead of 1.7; now it takes 2.4.

**A trap:** `luau_load` takes an environment, but looks up what a script uses of it in the globals of the *thread*, and keeps what it
finds when they are safe, as they are after `luaL_sandbox`. So a `print` of our own was never called. The shim loads in a thread whose globals are the
environment. And Luau answers `type(x)`, `typeof(x)`, `getmetatable(x)` and `vector.create(...)` without calling them, unless
`disabledBuiltins` names them.

With `host.limit`, a coroutine of the program is stopped with `lua_yield` in place of `lua_break`: the program itself goes on and can say
which test took too long. The same call of `interrupt` stops a program that uses too much memory.

**Coverage** (`bloodmoon test --coverage`): `host.compile(source, true)` compiles with `coverageLevel = 1`, a counter before each statement (2 would be each
expression), and `host.counts(function, counts)` reads them with `lua_getcoverage` once a spec is done. It gives, for each function in the file, how
often each line ran, and -1 for a line without a counter. Luau stops counting a line at 8,388,607, and a `break` alone on its line often has no counter.

### What it does to `blood build`

Small packages, a machine with other work on it:

| | first build | again, nothing changed | size |
|---|---|---|---|
| Blood alone | 5.1 s | 0.05 s | 0.15 MB |
| with prebuilt Luau libraries | 5.7 s | 2 to 4 s | 1.06 MB |
| with Luau's 59 files in `c_sources` | 113 s | 96 s | 1.37 MB, with Luau's own checks on |

`blood build --dev` of Bloodmoon itself, one run each on a machine with much other work, with prebuilt libraries where Luau is linked in:

| | first build | again, nothing changed | after an edit in `packages/testing/src/report.blood` |
|---|---|---|---|
| without Luau | 305 s | 0.8 s | 16 s |
| Luau linked in | 327 s | 116 s | 143 s |
| Luau in a second program | 312 s | 0.2 s | 19 s |

- **`--dev` loses its fast way.** Blood's quick development build on x86-64 is refused for a program with C inputs (read in Blood's source:
  "package native inputs"), also for one that only depends on such a package. This alone decided for the second program.
- The second program costs one process start for a run, and gains: a crash in C++ or a full memory does not take `--watch` down, and
  a call that cannot be interrupted can be killed.

### What it took

- `apps/bloodmoon-luau/` has a `package.blood` of its own, so nothing at the top of the repository looks into it.
- **`c_sources` was not enough.** Blood compiles a source that includes `<string>`, `<map>` or `<vector>` again on every build; on Windows it always
  compiles for Microsoft's DLLs (`-fms-runtime-lib=dll`); and it refuses `-ffunction-sections`, `-fvisibility=hidden` and `-static-libgcc` in a
  package. So `apps/bloodmoon-luau/build.mjs` compiles the C++ into one library, and Blood only links it.
- **Linux:** the program asks for libc, libm and the loader. `libstdc++.a` and `libgcc_eh.a` are copied beside our library, where the linker finds them
  first. From GCC 12 on, `libgcc_eh.a` asks for `_dl_find_object` of glibc 2.35, so that of the oldest GCC is taken. Built against the
  libraries of Ubuntu 22.04, it needs glibc 2.34.
- **Windows: written, not tried yet.** Our objects are compiled for the static C++ library and name no library; `package.blood` names `libcpmt.lib`,
  and `build.mjs` puts `libvcruntime.lib` first, as `release/npm/build.mjs` does. The rest of the C library is in Windows itself since 10.
- License: MIT, twice (Roblox Corporation; Lua.org, PUC-Rio). Both are in full in `THIRD_PARTY_NOTICES.md`, which has to go with the program.

## 2. Lune

Works today. Against it, all checked:

- `coroutine.resume`, and `pcall` of a `coroutine.wrap`, do not give what was thrown: a table becomes the text "runtime error: table: 0x…" with a
  trace. Official Luau gives the same table back.
- A native `vector` has no `.Magnitude` and cannot get one. Lune's own `Vector3` is another kind of value (`type` says `userdata`).
- An endless loop blocks all of Lune, `task.cancel` and its clock included; only killing the program ends it.
- A custom environment, which we need, turns off Luau's fast paths for library calls: a loop of `math.max` and `bit32.band` took 1.9 to 2.1 s
  instead of 0.5 to 0.8 s. Ours turns them on again with `lua_setsafeenv`, as Roblox does, I assume.
- Its Luau is chosen by its authors: 0.748 here.

## 3. A machine in Blood

What there is to write, by the lines of C++ that do it (blank lines and comments left out):

| Part | Lines | |
|---|---|---|
| lexer, parser, tree | 8 900 | types can be skipped, so perhaps half. `packages/compiler/src/luau/` has a tree and a printer, no parser |
| compiler to bytecode | 11 400 | a third is optimization, which can wait |
| interpreter, calls, metamethods, coroutines | 5 600 | |
| values, memory, garbage collection, weak tables | 3 500 | |
| tables and strings, with the order of `next` | 1 300 | must be copied exactly |
| number to text and back | 400 | |
| fast library calls | 1 800 | can wait |
| base, table, math, bit32, buffer, vector, utf8, os, coroutine, debug | 3 200 | |
| string library: patterns, `format`, `pack` | 1 600 | |
| errors with names and lines, the C interface | 2 900 | |
| all | 41 000 | |

I assume 15 000 to 20 000 lines of Blood for a slower one that passes the tests; all of Bloodmoon is about 73 000 today.

- **Speed:** Blood has no shared references, so a table is a number in a list, and each step checks its bounds. Not measured.
- **Where it would differ:** the order of `next` (hash, size of the table and the history of its keys all count; Roblox programs do lean on it);
  `#t` with holes; the last digits of `%.14g` and `tostring`; `math.noise` and `math.random` with a seed; the words of errors, which tests compare; when weak
  tables empty; which calls can yield; stack limits. Each difference is a test that passes here and fails in Roblox, or the reverse, and the user
  cannot tell whose fault it is. Luau also brings out a version nearly every week.
- **How to hold it to the official one:** Luau's `tests/conformance` has 58 files, 17 200 lines, that check themselves with `assert`. 32 run
  as they are, given `loadstring` and `collectgarbage`; the others need helpers in C++ or native code. Then run both machines on the same programs, ours and random ones,
  and compare every printed byte.

## For custom lint rules

- Compiled once, called very often: yes, `lua_ref` keeps the function, `lua_pcall` calls it. The shim needs one more function.
- Opaque handles with our own index function: yes, tagged light userdata (`lua_pushlightuserdatatagged`): a number, nothing to collect; one metatable for all.
- A stop that `pcall` cannot swallow, counted in work: yes, the interrupt above; count its calls instead of reading the clock, and it is the same on every run.
- A memory limit: `lua_newstate` takes our allocator, which refuses beyond a limit. That is an error a script can catch, so then stop it as above.
- Several machines side by side: yes, a `lua_State` shares nothing with another one; one thread each. The compiler has no state of its own either, I assume.
