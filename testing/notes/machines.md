# Which Luau machine runs the tests

Checked with Luau 0.751 (2026-12-18), Lune 0.11.2 (Luau 0.748 inside), Blood 0.0.22 and clang 19 on Linux x86-64.
"Checked" means a program was run or the source was read; the rest says "I assume". Times still open are marked **open**.

## Recommendation

**Build the official Luau in, behind a door of nine functions. Keep Lune as the machine until that has landed, and write a
machine in Blood only later, if at all, behind the same door.**

- It is Roblox's own language code, so a passing test means what it means there. Lune changes errors (below).
- A Blood program that starts Luau, compiles a file and prints its first line takes about 7 ms; Lune 43 ms.
- It adds 0.9 MB to the program. Lune is a second program of 14 MB, which every user would have to install.
- Bloodmoon needs one file of C++ for it, about 290 lines, and the C++ of Luau (59 files, 2.7 MB) in a package of its own.

One question of building decides *where* it is linked: see "What it does to `blood build`".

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
| Work | about a week, I assume | done | many months |

## Figures

One run each on a busy machine, whole process; the series of 15 is **open**.

| | `luau` | Blood program with Luau | Lune |
|---|---|---|---|
| first line of a one-line file | 8 ms | 7 ms | 43 ms |
| 100 small tests in one file | 10 ms | 9 ms | 89 ms (CPU 60) |
| memory, both | 9 MB | 9 MB | 21 MB |
| 20 million rounds of simple arithmetic | open | open | open |
| tables: 5 rounds of 20 000 items, sorted and walked | open | open | open |

The tests are `describe`, `it` and `expect` written in 20 lines of Luau: adding, `table.concat`, comparing tables, errors caught,
`string.format`. No Roblox world is in them; ours will cost more than the machine does.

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

The smallest set, for this machine and for one in Blood. A machine is an opaque number.

```blood
fn open() -> u64
fn close(m: u64)
fn seal(m: u64)                                                  // libraries read-only; programs get their own globals
fn load(m: u64, name: [u8], source: [u8], coverage: i32) -> i32  // a coroutine; 0: refused, see text
fn resume(m: u64, thread: i32, answer: [u8], seconds: f64) -> i32 // 0 ended, 1 asks, 2 failed, 3 stopped
fn text(m: u64, mut out: [u8]) -> u64                            // the question, or the error with its traceback
fn told(m: u64, mut out: [u8]) -> u64                            // what the program told since the last time
fn function(m: u64, thread: i32) -> i32                          // to ask its coverage after it ran
fn coverage(m: u64, function: i32, mut hits: [i32])
```

In Luau, `host.luau` sees one table: `tell(what, text)`, `ask(text)` (stops until Blood answers), `compile(source, coverage)`,
`load(bytecode, name, environment)`, `vector(metatable)`. Everything else stays in Luau, so it serves every machine.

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

### What it does to `blood build`

Small packages, a machine with other work on it:

| | first build | again, nothing changed | size |
|---|---|---|---|
| Blood alone | 5.1 s | 0.05 s | 0.15 MB |
| with prebuilt Luau libraries | 5.7 s | 2 to 4 s | 1.06 MB |
| with Luau's 59 files in `c_sources` | open | open | open |

Luau's own CMake build of the five libraries took 67 s with three jobs at low priority.

- **`blood build --dev` loses its fast way.** Blood's quick development build on x86-64 is refused for a program with C inputs
  (read in Blood's source: "package native inputs"). In the small packages an edit took 1.1 to 1.7 s instead of 0.6, also for a
  program that only depends on the Luau package and never calls it. For Bloodmoon itself: **open**.
- If it costs much, link Luau into a small second Blood program, started once per run. It costs a process start, and gains: a crash in
  C++ or a full memory does not take `--watch` down, and a call that cannot be interrupted can be killed.

### What has to change

- A package of its own, `luau-machine` or so, with the `ffi` block, the shim and Luau's sources at a fixed tag. Bloodmoon names it with
  `Dep { …, caps: [], allow_ffi: true }`. Bloodmoon's own `ffi: Ffi {}` stays as it is; `docs/architecture.md` gets a line.
- The sources rather than built archives, I recommend: one way for every system, nothing binary in the repository.
- **Windows: not tried.** Read in Blood's source: it compiles C with `clang.exe` and `-fms-runtime-lib=dll`, and links with `lld-link`
  and `msvcrt.lib`. So `-std=c++17` stays, `stdc++` and `m` stand only under `linux`, and archives would have to be built `/MD`.
  I assume the C++ library comes by itself (`msvcprt.lib`, named in the objects), and that users then need `msvcp140.dll`, from Microsoft's
  Visual C++ package. To try first, on Windows: the spike with `c_sources`, on a computer without Visual Studio.
- Linux: the program asks for `libstdc++.so.6`. With a copy of `libstdc++.a` in the package's `lib_dirs` it no longer does, and is 1.14 MB
  instead of 1.06. (`libs: [":libstdc++.a"]` is refused by Blood.)
- License: MIT, twice (Roblox Corporation; Lua.org, PUC-Rio). Both notices, `LICENSE.txt` and `lua_LICENSE.txt`, go in full into
  `THIRD_PARTY_NOTICES.md`, which has to go with the program. Nothing else is asked.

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
| lexer, parser, tree | 8 900 | types can be skipped, so perhaps half. `luau/` has a tree and a printer, no parser |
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

- **Speed:** Blood has no shared references, so a table is a number in a list, and each step checks its bounds. A trial of 100 lines
  runs the bytecode of the arithmetic loop above in safe Blood, with typed values: time **open**.
- **Where it would differ:** the order of `next` (hash, size of the table and the history of its keys all count; Roblox programs do lean on it);
  `#t` with holes; the last digits of `%.14g` and `tostring`; `math.noise` and `math.random` with a seed; the words of errors, which tests compare; when weak
  tables empty; which calls can yield; stack limits. Each difference is a test that passes here and fails in Roblox, or the reverse, and the user
  cannot tell whose fault it is. Luau also brings out a version nearly every week.
- **How to hold it to the official one:** Luau's `tests/conformance` has 58 files, 17 200 lines, that check themselves with `assert`. 32 run
  as they are, given `loadstring` and `collectgarbage`; the others need helpers in C++ or native code. Then run both machines on the same programs, ours and random ones,
  and compare every printed byte. This needs road 1 in any case: **the official machine comes first, and stays as the judge.**

## For custom lint rules

- Compiled once, called very often: yes, `lua_ref` keeps the function, `lua_pcall` calls it. The shim needs one more function.
- Opaque handles with our own index function: yes, tagged light userdata (`lua_pushlightuserdatatagged`): a number, nothing to collect; one metatable for all.
- A stop that `pcall` cannot swallow, counted in work: yes, the interrupt above; count its calls instead of reading the clock, and it is the same on every run.
- A memory limit: `lua_newstate` takes our allocator, which refuses beyond a limit. That is an error a script can catch, so then stop it as above.
- Several machines side by side: yes, a `lua_State` shares nothing with another one; one thread each. The compiler has no state of its own either, I assume.
