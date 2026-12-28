# Making Bloodmoon faster: a notebook

What was measured, what was tried, what it gave and what did not work, so that nothing is tried twice. This branch is
never merged. A figure here is what one commit gave on one day: the official figures are in `benchmark/results/` on `main`.

## The figures to beat

From the official series of 2026-12-24 (`medium-plain.md`, `medium-flamework.md` and `large-plain.md` in
`benchmark/results/`): `benchmark/run.mjs` on a shared Linux server (5 cores of an AMD EPYC), medians of 5 runs of each line,
the compilers in turn on the same game, every output compared with that of roblox-ts. Seconds of wall time; in brackets, for
a full build, the processor time and the peak memory. Bloodmoon runs on one core, rbxts-rs 0.1.7 on several. The files have
the ranges, the versions, the load of the server and what differs in the outputs. Times move with that load.

Medium game without Flamework (594 files):

| | roblox-ts | Bloodmoon | rbxts-rs |
|---|---|---|---|
| full build | 24.6 (44.8, 488 MiB) | 1.61 (1.69, 114 MiB) | 2.47 (5.84, 111 MiB) |
| nothing changed | 5.91 | 0.04 | 0.37 |
| one leaf edited | 6.30 | 0.57 | 0.57 |
| one file many import, body edited | 19.6 | 0.52 | 1.43 |
| the same, an exported type edited | 21.4 | 1.47 | 1.30 |
| watch, leaf | 1.41 | 0.42 | 0.43 |
| watch, hub, body | 12.6 | 0.44 | 1.49 |
| watch, hub, type | 12.3 | 1.37 | 1.36 |

Large game without Flamework (2,403 files):

| | Bloodmoon | rbxts-rs |
|---|---|---|
| full build | 5.40 (5.60, 230 MiB) | 3.40 (10.1, 236 MiB) |
| nothing changed | 0.10 | 1.39 |
| one leaf edited | 1.74 | 1.27 |
| one file many import, body edited | 1.32 | 3.07 |
| the same, an exported type edited | 5.40 | 3.27 |
| watch, leaf | 1.23 | 0.56 |
| watch, hub, body | 1.25 | 2.60 |
| watch, hub, type | 4.87 | 3.34 |

Medium game with Flamework. Bloodmoon builds the game for Flamework 1, flamework-rs 0.1.5 the same game for Flamework 2, so
the two columns are not the same work:

| | roblox-ts, Flamework 1 | Bloodmoon, Flamework 1 | flamework-rs, Flamework 2 |
|---|---|---|---|
| full build | 37.0 (68.8, 806 MiB) | 2.94 (2.97, 124 MiB) | 1.28 (3.14, 117 MiB) |
| nothing changed | 10.3 | 0.04 | 0.54 |
| one leaf edited | 10.3 | 2.74 | 0.42 |
| watch, leaf | 1.95 | 3.08 | 0.34 |

What a person with a real game feels comes first: an edit in watch mode, then an edit in a new process, then a full
build, then memory.

## How a change is judged

- **The output does not change by a byte, nor what is refused.** That includes the moment types are made: union members,
  Flamework's guards and `.d.ts` files are in the order types are created. Before and after,
  `node oracle/order.mjs --compare` gives the same counts. An optimization that makes a type earlier, later or not at all
  is wrong unless TypeScript does the same.
- Profile first, on the medium and the large game. Prefer less work (an algorithm, a cache with a sure key, laziness
  TypeScript also has) to clever code.
- Processor time or instructions, in an interleaved series of the old and the new program, at least 7 runs each. A gain
  under 2 % that is not beyond the noise does not go in. No code that is harder to read for less than 3 %.
- Nothing with a wrong answer in a rare case: no hash taken for equality, no cache without a proof of what makes it stale.
- When the new way is in, the old one goes.

# Notebook

## Edits and watch mode

- 2026-12-24, leaf edited, new process, one core, Windows, with #207: declarations 30 %, reading sources 11 %, reading outputs back
  12 %, imports and parsing 17 %, noting times 8 %, project files and listing outputs 10 %, checking and lowering
  the edited file 1 %.
- glibc settings (`GLIBC_TUNABLES`): fewer page faults, no reliable gain. Not taken.
- What a leaf has to read, medium plain: 17 of 594 files need their tree (#207). The rest are read only to see that
  they did not change. Next here: leave unread what the last build's stamps vouch for.
- That is #226: file reads of an edited leaf 2707 to 610, CPU 13 to 15 % less on Windows (25 rounds in turn).
- Looking at a file on Windows costs nearly as much as reading a small one. Asking by name (`GetFileInformationByName`) instead of
  opening it: 79 against 95 ms for 1188 files, not worth a foreign call. Folder listings have the times for much less, but
  can be out of date for a file with several hard links, as package managers make them. Not taken.
- Watch mode read all 5.3 MB of declarations at each rebuild to see they are the same. With the stamps of #276 it does not.
- Profiles taken on wall time: a single stall at opening a file once showed as a 17 % line. Drop outlier runs first.
- A saved leaf in watch mode, one core, Windows. Medium: 2640 file reads and 24,300 other file operations (open, look, list, close)
  before `watch-unread`; 448 and 24,270 with it. Large: 11,130 and 93,650 before; 1,528 and 81,390 with it (one pass; the
  counts repeat). A look at one file costs about 0.08 ms on Windows (1188 files, 95 ms).
- Where the other operations came from (medium, counted): 1992 questions of the build, 971 different; every output folder was
  listed four times, some missing paths were looked up 12 times (#275 asks each once until the build writes). And the
  watcher looked at every source twice. #278 looks only at what the system told of, and at everything after lost events, for a
  folder new to the watch, and every 10 s.
- #275, #276 and #278 together, one core, Windows, medians: a save 309 to 278 ms on medium, 822 to 676 on large, CPU 312 to 219
  and 1062 to 688 ms. Leaf in a new process 0.28 to 0.25 s and 0.81 to 0.72 s. Peak memory the same.
- The wait before a build (#421): 5 ms to join what the system tells of one save, then 10 ms of quiet when one whole file changed, 50 ms
  otherwise. A save 272 to 208 ms on medium, 651 to 596 on large, one core. 1 ms of quiet or 2 ms to join gave nothing more; 0 ms to
  join built twice for a file written twice.
- Default cores against `--cores 1` and 2, a save on large with all of the above but the shorter wait: default 461 ms, CPU 672, peak
  291 MB; two cores 518 ms, 641, 258 MB. Left at the default.
- Profile of a save on large after #278, one core, share of CPU: `read_program` 35 %, `vouched` 14 %, `read_graph` 12 %, `wait_told` 11 %, writing
  down what is known of the files (`Past.leave`) 1 %.
- `wait_told` was mostly asking where each folder really is. #435 asks once until something happens there: CPU of a save 688 to 641 ms on one core, 742 to
  672 on the default. The output comes no sooner, as this is after it.
- `read_graph` is listing and asking what stands at a path: about 850 folders and 1000 paths on large. #444 asks them on all cores ahead of
  the build, together with `vouched`: a save on the default cores 5 to 8 % faster (large 463 to 433 and 498 to 475 ms). The same in a new process, and on one core,
  gave nothing beyond the noise. Not taken there.
- Left for files and folders nobody touched, at each save: one look at each source and output (`vouched`, about 90 ms of CPU on large), one listing of each folder and
  one look at each asked path (`read_graph`, about 80 ms), and what `read_program` does with files it knows (about 220 ms). The first two are shares of the 640 ms above, and are what
  makes it right to leave a file alone: what the system tells can be lost or late, and network folders say nothing.
- Random edits found two faults that tests of one build cannot: declaration maps lost when an output was built over (#419), and a stray file kept in a folder
  that the build itself had made (#433). Both came out once some builds began without their output.
- Timing two programs in watch mode: the one that ran in that folder before starts from what it knew, so its peak memory is lower. Empty the cache of both first.
- #746 and #762, Windows, new process, one leaf edited, 72 rounds each with the older program twice, means without the slowest and fastest fifth, 95 % intervals.
  #746 (f09b51c7e to e64ff7dde) does not list every output folder again at the end to find the empty ones: small -1.7 ms (-2.3 to -1.1), medium -4.4 (-5.4 to -3.3).
  #762 (9e4f535de to 3ce802a83) takes the folders, links and kinds of files that the look at the last build asks for on several cores, instead of asking for
  them again one after the other: small 135.8 to 128.8 ms, -6.7 (-7.5 to -5.8), medium 192.8 to 180.2, -11.8 (-12.8 to -10.6), peak +0.4 MB. Nothing changed
  and full builds as before. On one core, so on Linux as it comes, nothing changes. This is #444's way for a new process; that it gave nothing there was on another day's `main`.
- Where it came from: with 2818cfe49 and clocks in it, finding the settings and folders took 18 ms of such an edit on medium, about 10.5 of them listing 307 folders in a row.
- The first form of #762 made a name for every answer also when nothing had changed: +0.45 ms on medium for a build that does nothing. They are made only when a build follows.
- Dropped: eight threads instead of four for that look, -2.5 ms on medium, under the bar.
- One listing of a folder on Windows is 6 "other" operations in `GetProcessIoCounters`. Counting them shows a change of 1 folder where the clock shows nothing.

## Writing on Windows

- Writing is a large part of a full build there: with bb77f9cd (the `checks.yml` program), 162 of 632 ms on medium, files not there before.
- What a folder costs: `std.os.mkdir_all` begins at the root of the drive and fails at every folder that is there already, about 0.46 ms
  for a folder 9 deep. Bloodmoon called it whenever a file could not be opened, so once for each new folder.
- 2026-12-26, a small program of its own (`blood build --dev`) that writes the output of a full build into an empty folder, in the ways
  below in turn, 21 rounds, nobody at the machine at the start, every output compared. `out` is 6 folders deep. Medians of wall time in ms,
  and processor time as a mean:

  | | medium, 594 files | small, 195 files |
  |---|---|---|
  | as in 3ca8aa55 | 145 (142) | 42 (42) |
  | each folder made once, before its first file | 133 (138) | 37 (39) |
  | all folders made first | 130 (130) | 37 (39) |
  | the same, 4 threads, 1 file at a time | 72 (162) | 23 (48) |
  | 4 threads, 8 at a time | 44 (138) | 16 (45) |
  | 4 threads, 16 at a time | 42 (125) | 14 (42) |
  | 4 threads, 32 at a time | 40 (122) | 16 (45) |
  | 4 threads, 16 at a time, neighbours in different folders | 41 (127) | 14 (42) |

- All folders first leaves empty folders behind when a file cannot be written. So `folders-first` makes each before its first file.
- That threads wait for each other in the same folder is not why one file at a time is slower: with the neighbours apart it is
  the same. Why it is slower is not known.
- On Linux making each folder once costs and gives nothing: user instructions the same to 0.03 %.
- The same in the compiler: 0.1.0-alpha.6 from npm, its code with each folder made once (#610), and that with four threads of 16 files (#615), both
  from `packages.yml`. Full builds, 42 rounds in random order, nobody at the machine, medians: medium 560, 538 and 479 ms, small 298, 291 and 276.
  Peak 139 and 109 MB in all. The step "writing compiled files" of `--verbose`, 21 rounds: medium 168, 146 and 55 ms, small 43, 41 and 16.
- 18 builds of medium with four writing threads killed on the way: 0 to 4 files empty or cut short, and the next build mended all.
- 0.1.0-alpha.6 against 0.1.0-alpha.5, both from npm, full builds, 42 rounds in random order, medians of wall time and peak:

  | | alpha.5 | alpha.6 | alpha.5, `--cores 1` | alpha.6, `--cores 1` |
  |---|---|---|---|---|
  | small | 404 ms, 83 MB | 289, 108 | 429, 82 | 406, 75 |
  | medium | 569, 151 | 527, 139 | 854, 112 | 813, 101 |
  | small with Flamework | 602, 89 | 575, 76 | 640, 88 | 592, 75 |
  | medium with Flamework | 1081, 120 | 992, 103 | 1164, 118 | 1087, 101 |

- What a build knows and still asked the disk, Windows, wall time, from #639 on with `main` twice in each round:
  - #627, what was written is noted without reading it back (8545cbca to 9058c0a2, 21 rounds, medians): full build of medium 476 to 442 ms, small 280 to 275.
  - #639, the copy of the runtime library no longer ends the notes (9058c0a2 to a0e439a0, 42 rounds): full build of small -4.3 % (-4.9 to -3.5), medium -5.5 % (-6.6 to -4.2). Edits the same.
  - #727, new output files written without a look at them first (b7cbb4001 to fd1c67187, 42 rounds): full build into an empty `out` small -7.1 ms (-9.1 to -5.1),
    medium -24.7 (-30.5 to -19.9); into a full one no gain shown; an edit -2.0 % on both.
- #741, up to eight writing threads instead of four (a452f62fd to 6e7a3a4cd): full build into an empty `out` small -5.0 ms (-9.1 to -2.1), medium -15.5 (-17.8 to -13.5), into a full
  one -11.4 and -15.3, CPU and peak the same. The writing alone, 594 files: 29 ms with four threads, 16 with eight, 15 with twelve.
- A full build into a full `out` is noisy: small looked slower twice (+5.3 and +3.2 ms) for a change that cannot matter there. With 120 rounds and the older program as a second
  file it was -1.2 ms (-3.2 to +1.0), and the older program differed from its own copy by 3.1 ms. Look at the control before the result.
- 0.1.0-alpha.9 against 0.1.0-alpha.8, both `@rofoundry/bloodmoon-win32-x64` from npm, usual cores, new process, random order, alpha.8 twice, nobody at the machine. Medians of wall
  time and peak; the difference is of the means without the slowest and fastest fifth, with 95 % intervals. The control lay between -0.3 and +1.0 %, and its interval held 0 each time.
  The Luau was the same. Leaf: `src/shared/util/ring-buffer.ts`; hub: the types of `src/shared/types/ids.ts`. FW is with Flamework:

  | | small, 195 files | medium, 594 | small FW, 184 | medium FW, 583 |
  |---|---|---|---|---|
  | full, 42 rounds | 244 to 228 ms, 109 to 108 MB | 395 to 355, 139 to 138 | 464 to 444, 76 to 76 | 782 to 737, 103 to 102 |
  | | -6.2 % (-6.8 to -5.6) | -10.0 (-10.9 to -8.9) | -4.3 (-5.1 to -3.5) | -5.4 (-6.3 to -3.8) |
  | leaf, 60 rounds | 132 to 124, 54 to 54 | 189 to 177, 70 to 70 | 193 to 186, 59 to 59 | 284 to 272, 79 to 79 |
  | | -6.0 (-6.5 to -5.5) | -6.5 (-7.0 to -6.1) | -3.8 (-4.2 to -3.4) | -4.3 (-4.8 to -3.8) |
  | hub's type, 42 rounds | 270 to 223, 74 to 109 | 485 to 345, 100 to 140 | 469 to 408, 78 to 112 | 709 to 698, 146 to 146 |
  | | -17.7 (-18.5 to -16.9) | -29.0 (-29.6 to -28.1) | -12.8 (-13.7 to -11.9) | -1.5 (-3.1 to +0.1) |
  | nothing changed, 150 rounds | 21.6 to 20.6, 7 to 7 | 28.2 to 26.3, 8 to 8 | 22.9 to 22.0, 7 to 7 | 29.8 to 28.0, 8 to 8 |
  | | -5.4 (-6.9 to -3.9) | -6.9 (-7.9 to -5.8) | -4.7 (-6.1 to -3.3) | -5.7 (-6.7 to -4.7) |

- Why medium with Flamework gains nothing on the hub's type: alpha.8 took several cores there already (peak 105 MB on one core, 147 as it comes; in medium without Flamework 98 and 100). The
  limit was nine tenths of the code, #737 made it two thirds, and the edit reaches 90 % of the files in both games. That one lay above the limit and the other below follows from the
  peaks; the shares were not read out. About 270 to 300 of the 700 ms are "running transformers", on one core or several. With `--cores 1`, 30 rounds: 940 to 920 ms, -2.0 % (-3.0 to -1.0).
- Three builds are not enough to compare two versions: on that line three of alpha.8 had given 914 ms and three of alpha.9 1041, so the newer one looked 14 % slower.
- Against several threads on Linux, see "From the parser to the printer, and memory": there they gained nothing.

## Roblox's declarations

- 2026-12-24, Linux, d8ebf9c, release with symbols, SIGPROF sampler (`perf` is not allowed on that machine). A
  project of one file over the medium game's packages: 0.17 to 0.23 s CPU, of which reading the library 64 % (parsing 49 %, finding
  and reading the files 14 %, of that `is_module` scanning `enums.d.ts` and `None.d.ts` in full 7 %), binding 22 % (of that 5.7 %
  spelling guesses for the two names `@rbxts/types` forgets, in an error nobody shows), dropping the trees at exit 2 %. Leaf
  edited, medium: reading the library 23 %, binding 14 % (some 8 of it the library's).
- Trial of a tree kept on disk (`@derive(bind.Pack)` on the tree's types, no hand-written code): 204k nodes, 18 files, 10.6 MB
  with the texts; parse 95 ms, read 6.5 ms and unpack 35 ms, on a loaded machine. `Bound` cannot be kept: the library's
  parameters get their symbols while the program's files are visited, after the program's own, so the numbers interleave.
- An idea, not measured to the end: `None.d.ts` and `enums.d.ts` are most of 5.3 MB and parse in
  about 60 ms on Windows; `enums.d.ts` alone is 2.25 MB, nearly all namespace bodies few programs look into.
  Parsing those bodies when they are first asked for looks like the best gain for the least risk; binding has to
  know their names without the body, and an error inside must still be reported when TypeScript would.
- Keeping the parsed form on disk: a node holds `Vec` and `str`, so it cannot be mapped into memory, only rebuilt. The time to
  clone `Ast` and `Bound` is then the least any kept form can cost: measure that first (not done).
- Such a form is stale when any of these change: the text, the compiler, the options that reach the parser.
- First piece, branch `speed-declarations` (f096de6 on 12ab9b8): no spelling guess in the library, `is_module`'s tokens go to the
  parser, comments searched for their end. Interleaved CPU medians: one-file project 197 → 168 ms (−14.7 %, 15 runs each),
  medium leaf 537 → 468 ms (−12.8 %, 11 runs each). Order counts the same before and after. Parse of the library in the trial
  ~100 → ~86 ms.
- A tree kept on disk, decided 2026-12-24: not yet, only when it can be read back in under 10 ms. With `bind.Pack`: 10.6 MB a project, read 4 to 12 ms plus unpack 30 to 62 ms (~43 ms) against ~86 ms to parse; pack 13 ms plus
  write 17 ms after a miss. Gain ~45 to 50 ms a process: one-file project −35 %, medium leaf −10 %, full −3 %, watch nothing (`Held`
  keeps it). `Bound` cannot be kept (symbol order). Keys, every way it can be stale: (1) the compiler, `own_stamp`; (2) each
  declaration's text, `Traced` stamps; (3) where they were found: the typeRoots listing, each `package.json` (types, typings,
  main, `"typings": null`), each path `file_or_dir` tries, lstat and real paths behind links, `/// <reference>` targets, the
  `node_modules` folders `find_types` walks up: all the questions `Traced` notes, kept and asked again as `Held.library` does
  in watch mode; (4) the options dir, typeRoots, types and the `roblox` place (Origin.Roblox or Global), in a key compared whole,
  plus a form string; (5) the loader's state (files, modules, unread, seen, real_dirs) kept with it; (6) a torn file: xxh64 of
  the whole and `Malformed` fall back to parsing; written by rename.
- A project with Flamework binds the whole program twice (the source for the transform, then
  the transformed text), 65-100 ms on medium and 170-250 ms on large each time, most of it the packages. The library's
  trees keep their node ids in the second tree, but `bind` hoists every file, merges global declarations and module
  augmentations of the program into the library's symbols, and numbers the two interleaved. A library binding that a
  second checker could start from would save about 3-4 % of such a build.
- After the first piece (#229), one-file project: parsing and scanning the library 56 %, binding 18 %
  (spread: `visit_module` 3 %, map probes 1.7 %, nothing else over 1 %), reading the files 7 % (kernel copy, UTF-8 check, lstat,
  hash), dropping trees 2 %. Medium leaf: library 24 %, binding 11 %, checking the edited file 3 %. The first checking of the
  library's types for a program is small.
- No kept tree under 10 ms in today's layout: Blood has no safe way to copy a `Vec<Node>` as bytes, and a hand-written decoder of
  every variant brings back what `bind.Pack` avoided.
- `golden/public.mjs`: evilbocchi/fletchette gives DIFFERENT LUAU on main 12ab9b8 too (not from #229); `public.txt` has it refused.
- fletchette: a `public.mjs` from before #221 does not install `rbxts-transformer-flamework` (the project names it, does not depend
  on it); stock then warns and compiles without it. With #221's script it is the same. Left: Bloodmoon applies Flamework where
  stock skips a transformer that is not installed.
- Unions deduped by sorting (#257), a7b8174, Blood 0.0.22, full builds, one core, CPU medians in turns: Velover/input-actions
  8423 → 4154 ms (−50.7 %, 5 pairs), medium plain 1693 → 1707 ms (+0.8 %, 15 pairs, faster in 8), large plain 5747 → 5749 ms
  (9 pairs, faster in 5). `Direction1D` there is an intersection of unions multiplied out into thousands of parts, and each part was
  looked for in all those before it. Measured before #264 (df313c32), and the two figures
  of input-actions do not hold after it: right before it one of its calls took 2.5 s, right after it 39.2 s. The 277 members wanted
  there were multiplied out into 168,416, and `is_discriminant` asked each of them for each property. Repaired by #403.
  **With #403, 2026-12-25,** the programs GitHub built, one core, CPU medians in turns, the same 16 errors told by all: 1777f435 with
  #257 taken back 28,439 ms, 1777f435 itself 7,908 ms (−72.2 %, 9 pairs, faster in 9), peak memory 176 → 208 MiB. Right before
  #403, one run: 21.1 s. So #257 is worth more there after #403 than when it was first measured.
  **Closed: keeping what comes of such an intersection.** #403 does that already, for each one in which nothing can change any more. Counted
  2026-12-26 on input-actions, d7731ac8 with #556, one core: multiplying them out is 7.8 % of the build (1,666 samples in two builds),
  but 1,628 are made for the first time (382,018 members tried), 1,750 are found again, and only 3 are made again (12 members), two of
  them with another result than before. So nothing is left to gain there.
- Classes that extend and override: 10 to 40 copies of the 77 biome brains cost about 0.9 ms a class, tsc about 1.1 ms. The cost
  grows with their number, not faster, and nothing in it is over 1 % of a medium build. Left as it is.
- Lazy bodies for the namespaces of `enums.d.ts`, the most they could give, 2026-12-25, a834c28, Blood 0.0.22: copies of the games
  in which the bodies of the 650 enums (of 668) that no source file names are one comment of the same length each, a leaf edited in a
  new process, one core, CPU medians in turns, the same Luau throughout. Medium, 15 rounds: 399.0 → 335.2 ms (−16.0 %, faster in
  14). Large, 11 rounds: 849.2 → 808.3 ms (−4.8 %, faster in 9; its runs go from 691 to 1145 ms). With 706 bodies of classes in
  `None.d.ts` hidden too: −20.1 % and −4.8 %, so those are not worth it. The bar set before was 8 % on medium and 5 % on large:
  **medium is over it, large is not, so it was not met.** Going on all the same, since both games load the same declarations and
  both show a saving, 64 and 41 ms. It is a ceiling: the hidden bodies had no tokens either, and a real version must read
  those (all of `module_tokens` is 3 % of a medium leaf) and parse the bodies that are asked for.
- The bar for the real version, set before it is written: at least 8 % on the medium leaf and 3 % on the large one, 21 rounds
  each. If one misses, it is closed.
- Those bodies hold 143,000 of the 248,000 nodes of `@rbxts/types` and `@rbxts/compiler-types`.
- What leaving out the bodies of Roblox's enums has to mind, read in the code on 2026-12-25 (c9631b63), nothing built yet. Each of the
  668 enums has `export type X = X.A | X.B` beside its body, which the binder resolves at once and would ask for the body. So that
  right side is left out as well, only when it has exactly that shape and no type parameters (all 668 have; 11 with one item), and
  only in a partial build, without transformers and without declaration files. A left-out type is a kind of node of its own, not an
  empty union. The 25 places that read the right side of an alias from the tree, and what each does when it is missing:
  - It stops the round. `type_node`, the one way to the type itself, through which these go: `named_now` (check.blood 338), a
    statement of a file (check.blood 693), `names_property` (space_order), `alias_body` for variances (variance_marks 33,
    alias_relations). Two look at the tree themselves: `damage` (broken_types 52), which
    needs a line of its own, and `lost_type` (lost 118), which turned out never to meet one.
  - It passes over it, on purpose: the binder's visit (bind 622), which resolves nothing until something asks.
  - It cannot meet it, for that shape. It looks at one alias by its name, none of them an enum: order 45 (`LuaTuple`), keys_loop 27
    (`Extract`), async 103 (`Awaited`), rests 149 (`Omit`). It returns before when there are no type arguments or parameters:
    `is_chosen` (alias_names 266), `names_members` and `names_function` (subst 728, 741), `check_variances`, `alias_variances`. Only
    an alias of `{ ... }` gets there: `list_members` (members 94), type_ids 16. Only a type without a namespace of its name:
    `writes_member` (missing_names 152). Only the word `intrinsic`: bind_types 61.
  - It says the same as with it: `meet` (order 75) and `gives_back` (alias_names 234), which ask whether it is `{ ... }` or a type
    parameter. It is neither.
  - Not in such a build: type_ids 16 and macros 185 (Flamework), inferred 530, write 310 and copied 192 (declaration files).
  A build with Flamework that leaves files alone would have to look at its two first.
- What the first version of that gave (2026-12-25, not in a pull request). An edit reads the bodies of the enums that the project's
  files name and of those an earlier build missed; a build that meets a missing one starts again with it.
  - How often it starts again: 60 random edits of the medium game, each from the state right after a full build, which kept 23 of
    668 enums. 48 started again: 34 of 42 that add a constant and a print, 4 of 7 with `print(Enum.X)`, 10 of 11 with
    `Enum.X.GetEnumItems()`. Limit set before: about one in fifty.
  - Why: a file's words do not show the enums that the types behind it reach. Twelve tiny programs in a new file (`new Instance`,
    `GetService`, `IsA`, arrays) missed none; files of the game missed 2, 16, 28, 46, and one that makes sounds 645. Which step of the
    checker asks for them was not traced.
  - The list only grows, so one edit of that last file keeps nearly all enums for good. A list per file would still start again at the first
    edit of most files: a full build works a type out once, for the file that asks first, so it cannot tell each file's enums.
  - Best case, edits whose enums were all known: medium leaf 225.7 to 203.7 ms (-9.7 %, faster in 7 of 7), large leaf 447.6 to
    426.6 ms (-4.7 %, faster in 5 of 7). Seven rounds in turns with c9631b63 on a busy machine: rough. Same output.
  - Correct as far as it was run: 60 steps of a project made for it and 50 random edits on medium (every fifth compared) gave what a
    full build gives. Not measured: what starting again costs, the large game's and public projects' count, the saved list.
  - **Closed, 2026-12-25.** It gained 9.7 % of a medium leaf and 4.7 % of a large one when nothing was missed. What was missing is a way
    to know beforehand which enums an edit reaches: 48 of 60 edits started again, where one in fifty was the limit.
- The one copy of the library's nodes in an edit that reads many trees (18.7 MiB, about 11 ms of a leaf on large, 1.4 %), read in
  the code, 2026-12-25. `Loader.parse` reserves the text of the declarations / 24: 4,892,457 bytes, 203,852 nodes, 18.7 MiB at
  96 bytes a node. The program's nodes go behind them in the same table. When it is full it doubles, which copies it: once for
  that leaf, twice for a full build of large (573,000 nodes, a last block of 74.7 MiB, four times the first).
  A table of its own for the program is not cheap, since every node is found by one number. Room for the program is: add so many
  nodes for each file of the project to what `Loader.parse` reserves (large has at least 154 a file). Room that is not used is not
  resident. By itself it is under the 2 % that a change must bring. If the bodies of enums are left out and the room stays as it
  is, the leaf should fit by a small margin, by reckoning and not measured. So: look again after that, and add the room then
  if the copy is still there.
- **Tried and dropped: reading the packages earlier and on two cores** (#511, b71a4d30, and a second form that parsed them in two parts, a07f7372; both branches are deleted), 2026-12-25. The
  packages were read from the moment `tsconfig.json` is known, and their files parsed in two parts at once. Against 28018e93, programs GitHub
  built, full builds with four cores, 61 rounds in turns beside a second copy of `main`. Two marks inside the program: the packages are ready
  11 to 12 ms earlier on small (80 → 67) and 21 ms on medium (75 → 55), but the last file is checked no earlier: on small 2 and 16 ms later
  than with the two copies, on medium 1 later and 4 earlier. The bar was 10 ms earlier on small. The plain programs show no gain either, and small
  takes 64 to 87 ms more CPU. From the packages to the last file checked takes 15 to 28 ms longer; likely, not measured, because the
  other cores parse the project's own files in that time and the build waits for both.
- **What is ready earlier is no gain until the last file is checked earlier.** Mark both. And run a second copy of the old program in every
  round: over 61 rounds two copies of one program differed by up to 17 ms on small, so 4 ms cannot be seen in whole builds.

## The checker

- Before #169, medium, one core: checking 55 %, lowering 15 %, parsing 11 %, binding 7 %.
- `std.seek` (probing maps) is 9.9 % self time in a full build, spread over many callers: no single one to fix. Fewer lookups per
  question, or an index by node instead of a map, is what would help.
- Types cannot be carried from one build to the next: their order is the order of union members.
- `Direction1D` of input-actions (`B & CheckBindings<B, T>`) takes about 20 s: something there grows faster than the program.
- 2026-12-24, medium plain, one core, d8ebf9c: `server/content/brains.ts` (183 lines) takes 128 ms of
  the 849 ms of checking, 15 %, and 697k of 4.3M allocations. It is one `new Map<EnemyKindId, BrainFactory>([...])` of 75
  `[ID, (record) => new XBrain(record)]` pairs; the 75 classes are checked before it. Next most per node: the 77 biome brains
  (`extends SwarmBrain`, an `override`), 21 us a node, against 2.8 for the content tables.
- 2026-12-24, Linux, one core, origin/main d8ebf9c. Large is 3.34x medium in CPU, as its lines of TypeScript
  (3.35x). Counts beside tsc's, large minus medium (tsc checks the library too): types +53k for us, +50k for tsc; relation
  cache +128k, tsc's caches +159k (strict subtype +123k); our substitutions that miss their cache +29k, tsc's
  instantiations +63k. No cache is missing: the cost is per question.
- What grows faster than the program: `narrow_union` (subtype reduction of array literals) over the brains-N.ts and codex
  pages-N.ts tables, 1.04 s of 5.9 s on large, 0.14 s on medium: n² pairs, as tsc does (its strict-subtype cache). Per pair,
  `relate_props` typed every member of both classes before comparing any, walking the bases twice per member; tsc reads
  presence by name, then modifiers, then the target's type, then the source's, and stops at the first that fails (the
  protected `decide` of another brain). `first_unit` typed every Array method of each tuple, where tsc stops at `length`.
  Branch `speed/lazy-props` (#252) does both as tsc does. Measured on 31457f56 with Blood 0.0.22, one core, full builds, runs taken
  in turns, median of user and system time: large 5.191 -> 4.828 s (-7.0 %, 7 runs each, the slowest now under the quickest
  before), medium 1.506 -> 1.417 s (-5.9 %, 9 runs each, a little overlap); same Luau and messages.
- Its first version refused any function where a `Function` was wanted: what can be called lists none of the members of
  `Function`, which `function_prop` asks last. `blood test`, roblox-ts's own tests, the benchmark check and the public projects
  of that day all passed over it. A second way to ask an old question needs tests of what each fallback of the first finds.
- With that change in, large, 6,090 samples of four builds: checking 57 %, `sigs_of` 6.4 % inclusive, `bases_of` 4.1 % (in part
  inside the former).
- In the checker, allocating, copying and freeing is 14.7 % of a large build and map probes 12.1 %. `bases_of` alone is
  4.4 % (three lookups, each cloning its list). Blood's Map is a swiss table with an index: several misses per probe.
- No hardware counters on that machine (`perf_event_paranoid` 3): only long interleaved series; noise about 5 %.

## From the parser to the printer, and memory

- 2026-12-24, Linux, d8ebf9c, release with symbols, `--cores 1`, SIGPROF sampler by frame pointers (10 runs medium, 3 large).
  Share of a full build's CPU, medium (1.47 s) and large (8.3 s): checking 51 % and 53 %, lowering 13.4 % and 11.9 %, parsing
  9.1 % and 5.2 % (the library's included), finding and reading the program's files and their imports 6 % and 6 %, reading
  the library 7.1 % and 2.2 %, writing 3 % and 4.1 %, `Router.place` 2.0 % and 2.8 %, `past_of` 1.5 % and 1.4 %, dropping
  the checker and the tree 1.4 % and 1.3 %. Lowering is flat: a third of it is checker questions (`sigs_of`, `union_of`,
  `bases_of`), a quarter runtime (map probes 10 %, frees, clones), a quarter its own code, a tenth `luau/`. Nothing in it
  over 3 % of lowering. libc and the kernel are 15 % of all samples, most of it file I/O.
- Grows faster than the program (large has 4.1x the imports of medium): `Router.place` 10.8 us an import on medium, 21 on
  large; writing 7.7x for 3.5x the bytes.
- Peak memory, medium 109 MiB, large 227 MiB (RSS, `--cores 1`), probed in the build: 6 MiB at start, 41-43 after the
  library (its 191,758 nodes are 17.5 MiB, its texts 8.3 MiB), 75 and 105 after the program's own files (311,856 and
  573,259 nodes in all), 104 and 219 after checking, 108 and 227 after lowering. So trees are 28 and 52 MiB, texts 9 and
  11, the checker 30 and 114 MiB, lowering 4 and 8. Outputs are kept twice until written (`made.files` and `lowered`):
  1.2 and 4.6 MiB each.
- What the checker holds at the peak, large: `Sig` 184 bytes x 81,621 = 14.3 MiB (in a vector of 23 MiB), `Kind` 80 x
  93,919 = 7.1, `Shape` 136 x 36,787 = 4.7 (vector of 10), `Prop` 40 x 61,247 = 2.3, `SigParam` 32 x 130,642 = 3.9,
  `Symbol` 56. Maps by allocating site (live bytes): `Bound.declare_import` 5.5 MiB in 8,128 maps, `Bound.link` 4.6 in
  6,718, `Types.sig_finds` sets 4.1 + 1.1 in 18,600, `Checker.list_members` 2.8 in 2,643, `Bound.put` 2.2. An empty `Map`
  is 128 bytes and its first entry takes about 300 more.
- Sizes: `Node` 96 bytes (16 of positions, then `Data` 80: an 8-byte tag and the largest variant, `Func` and `Class` at 72).
  Struct fields are laid out by size, the fields of an enum's variant in the order written: `Func` written with its `Vec`
  first takes 64. `Class` needs 71 bytes whatever the order, so `Data` stays 80 unless one of its fields changes type. The
  `Vec<u32>` inside nodes are only about 1 MiB at all sizes (80,982 non-empty on large): not worth a change of layout.
- The node vector doubles from the library's 18.7 MiB to 37.3 (medium) and 74.7 (large); the part never written is not
  resident, so that costs no memory.
- Memory, tried or estimated: interning by hash instead of by key saves little. Not tried: arrays by node only for the
  program's nodes (declarations are never lowered), smaller `Sig`, `Kind`, `FlowNode`, `Data`, and
  dropping the fields of `Bound` that nobody reads after the checker.
- On Linux, the 500 `madvise` calls are the Blood runtime (16 KiB blocks) and the 640 `mprotect` calls glibc's arenas. Neither showed in time.
- A release build with profile data (PGO) took 18 and 20 % less CPU on the small and the medium game, thin LTO with -O3 12 and
  9 %. One trial, 2 runs each, on an older compiler: a hint. Judge your own change without either.
- A tree made of flat arrays: too large a step for
  small pull requests. `a.nodes[id].data` is read 2,142 times in 198 files; 910 patterns bind a variant that holds a
  `str`, and most others bind its `Vec<u32>`. Every file of `check/`, `lower/`, `dts/`, `flamework/` would change at once.
  What the layout allows today: a `str` of 23 bytes or fewer is inline, and an empty `Vec` holds no block. In the
  library 19,571 of 191,758 nodes have a non-empty `Vec`, and long names are near none. So about 90 % of its nodes hold no
  pointer: an unpack that copies the node array whole and rebuilds only the other 10 % is what the present tree allows,
  if `bind.Pack` or Blood can be made to do that.
- What the size of a node costs, measured the other way: `Node` with 16 bytes of padding (112), medium, `--cores 1`, 9
  interleaved pairs on fce7a26: CPU 1.744 s against 1.778 s (+1.9 %, within the noise: 5 of 9 pairs), peak 108.8 against
  112.5 MiB (+3.7 MiB). So `Data` at 64 bytes would give about 2 % CPU and 3.5 % memory on medium, 8.7 MiB on large. It
  needs `Func`, `Class` and `Jsx` to lose a field each (`Class` holds 71 bytes in any order), which changes their readers
  in `check/`, `lower/`, `dts/`: not now.
- 2026-12-25, a7b81741, release with symbols, `--cores 1`, large, sampled over 10 edits on a busy machine (shares, not
  timings). ms of CPU an edit, for the benchmark's leaf (reaches 785 of 2,401 files) and an ordinary file (reaches 17, the
  median; 9 to 46 are the quarters on medium, 11 to 109 on large). New process: 819 and 646. Watch mode: 836 and 664.
  So four fifths of an edit do not depend on the file edited.
- The ordinary file, new process: reading the library 102, allocation and copying 88, `read_graph` 62, `recall` 38,
  `Finder.find_in` 37, `outputs_of` 26, `misplaced` 22, `past_of` 20, binding 40 (nearly all of it the library's
  declarations). Watch mode: no `recall` and no library, but `wait_told` 108 and `Past.leave` 53.
- Only loading the trees that the check asks for can win at most the difference: 173 of the leaf's 819, nothing for an
  ordinary file. Set aside for edits; a full build or an edit of a hub may still want it.
- Keeping the binding in watch mode: at most 76 for the leaf (with the flow graph) and 35 for an ordinary file, of which
  about 35 are the library's in both. By reading, symbol numbers are only compared for equality and used as places. What
  stands in the way: all is by node number, and a changed file moves the nodes after it; files are bound together, phase
  by phase; and the check adds symbols to `Bound` and changes the kind of one (`check_part`). The library's nodes come
  first, so its part could be kept alone, unless the program declares globals or adds to modules.
- One leaf build in a new process, large, asks the system for 7,081 `fstatat`, 3,719 `open` (about 2,700 of them folder
  listings), 1,904 `read`, and has 8,248 minor page faults. That is 119 ms of the 793 in that series; in watch mode 205 of 737.
- To see what is live at the peak: a full build of large (3871d9f7, `--cores 1`) has 237 MiB live, of which one block of 74.7 is
  `Ast.nodes` for 573,000 nodes. It holds about 52 MiB of nodes; the rest is room from doubling, and not resident.
- What an ordinary edit costs since: main with #276, #278, #394 and #421, large, sampled, ms of an edit (leaf new and watch, ordinary
  new and watch): all 785, 624, 618, 543; `read_program` 205, 143, 121, 120; `check_timed` 108, 99, 49, 50; `library_of` 112
  and 114 in a new process; `read_graph` 59, 54, 56, 57; `past_of` 40, 42, 24, 28. In `read_program` for an ordinary file, all of it for
  files that did not change: `find_in` 32 to 34, its own body 27 to 34, `turns` 12, `Copies.one_of` 6, `Names.admit` 5 to 9.
- Tried, no gain: ending the process without freeing the program, checkers, finder and trace (they stay in `Held`, and `main`
  leaves by the C library's `exit`). By samples freeing at the end is 25 to 40 ms of 785, but against main, 14 pairs and 42
  rounds on large, 14 and 65 on medium, new process: -0.1 ± 9.8 and +8.3 ± 5.1 ms of 505 and 359 on large, -6.3 ± 3.8 and
  +1.3 ± 2.8 ms of 258 and 172 on medium, where the same program again gave -19 to +7. A full build of large: 2.682 and 2.700 s on
  one core, 3.040 and 3.001 on two. Why the samples promised more is not known. Peak within 1 MiB. The branch is `speed-end-unfreed`.
  **Taken up again, 2026-12-26:** Blood frees a value after its last use, so `held` went just before the call to `exit`. That branch has
  `held` for the last time in the same place, so it very likely freed all the same and tested nothing. A trial written like it saved 0.9 of 2,312 M
  instructions. With `held` used once more after the `exit`: small 2,309.1 -> 2,248.3 M (-2.63 %), medium 4,135.8 -> 4,051.6 (-2.04 %), small with
  Flamework 3,314.7 -> 3,299.2 (-0.47 %), `instructions:u`, one core, same Luau; cycles of the kernel no higher as far as 24 turns
  tell (-1.6 %, -9.2 to +4.1). It is #593. So count first that a trial does what it is to test.
  The branch (aef93335) against 588830fb, GitHub's programs: small -2.48 %, small with Flamework -1.30, medium -1.94, medium with Flamework
  -1.0, large -1.5; peak without large pages, 6 builds each: +0.37, +0.06, +0.98, +0.02, +0.38 %.
  Counted again by itself on a merge with the memory changes, #463 and #594, 24 turns, the program without it twice. Medium, one core,
  with large pages: instructions -1.70 %, peak +0.96 ± 0.57 MiB of 104 against the mean of the two (one of them against the other +0.11 ±
  0.71). Three cores: instructions -0.48 % on medium and -0.60 on small, peak no higher as far as this tells (medium -2.0 ± 1.9 MiB, small
  +0.1 ± 1.1), and the clock tells nothing (the same program again differs by up to 10 %). On three cores it saves 23 M on medium where
  one core saves 69 M: the difference, at most about 0.9 % of the instructions and spread over three cores, is most likely the checkers
  of the groups, which are still freed. Not taken up. Full disk, full stdout, no room for the notes, and 971 KB of errors through a
  slow pipe: the same with and without it, on Linux.
- `std.os.exit` ends without what C calls at the end, so a program with counters (`--pgo generate`) writes no counts, without a
  word, and `release/build.mjs` would learn nothing from whole projects. The C library's `exit` writes them.
- A save in watch mode with #276 still read what the edited file leads to: 1,808 read calls for the leaf on large, 972 on medium,
  272 for an ordinary file. With kept trees taken for what the system says is the same: 240 in all four (branch `speed-held-texts`).
- What one series of 14 pairs can show on a machine that others use is about 5 %. Several programs in turn, with the first one in it
  twice, 40 to 70 rounds, trimmed means of the differences: errors of 2 to 4 % on large and 1 to 2 % on medium, and the program
  against itself still came out at -3.8 to +2.0 %. A gain under 3 % on an edit needs a count of what is done, not a clock.
- Comparing the words of a token without copying them (`is_reserved(p.text_at(i))` and the like), tried and dropped, release
  programs on 23ef260f, one core, programs in turn, the first one twice to show the noise: `fmt --check` over the large game,
  196 rounds, 332 ms, +2.9 ± 2.9 (the same program again: +4.6 ± 3.0). Medium: new process, leaf 220 ms, -4.7 ± 1.9 (again: -2.0
  ± 2.0), ordinary file 145, +0.5 ± 1.5; watch mode 147, -0.6 ± 2.1, and 97, -0.4 ± 1.2 (again: -3.7 ± 1.5). A text of up to
  23 bytes is held in place, so copying a word asks for no memory. Lending all texts of tokens (#261) had shown 12 % of parsing alone,
  on an older compiler; it does not fit since names can have escapes.
- What a file shows to others (`shape`), found in one pass over its nodes and with names looked up without copying: no gain shown
  in a full build. By samples `shape` is 38 of the 58 ms of `past_of` on large, and 20 to 25 less was the estimate, under 1 %.
  Programs in turn against 107edb28, one core, wall: large +14 ± 52 ms of 2,928 (12 rounds; the same program again +26 ± 68), medium
  -13 ± 27 of 1,028 (18; again -9 ± 19), small -26 ± 13 of 597 (18; again +1 ± 13), where all of `past_of` is 8 ms, so that is no
  gain either. `past_of` alone was not timed. With several cores #494 runs it beside the check. The branch is `speed-shape-scan`.
  **Taken up again, 2026-12-27, #623**, counted by `instructions:u` on 40f4a876, one core, GitHub's programs: small -0.66 %, small with Flamework
  -0.62, medium -0.83, medium with Flamework -0.78, large -0.94, same Luau. 18 pairs by the clock could not show that.
  On `main` since 394a9f04. The same random edits by it and by the `main` before it, each over its own last build, gave the same on 8 projects of 40 to
  80 steps and the 58 golden ones. Both need a first build of their own for that: over a copy of the other's folder the next build is a whole one, which
  orders the members of a union otherwise in a project with Flamework, as is known.
- Binding in a full build, large, one core, by samples: 152 ms, of which imports 39. Working out what an import means once instead of
  twice would save 6 to 8 ms (estimated), so it was not built.
- For where imports lead in Roblox (`Router.place`): the place of the importing file worked out once instead of for every import, and
  whether a path is clean or under another found by searching, not byte by byte. No gain, dropped. Samples gave `Router.place` 80 ms of a full build of large; why that does not show is not known, so
  do not take it up again from the samples alone. Programs in turn, the first one twice, both on 2bce80db, one core, wall: large
  +55 ± 59 ms of 2,828 (16 rounds; the same program again +8 ± 50), medium +12 ± 12 of 921 (30; again +2 ± 18), small -5 ± 14 of
  565 (40; again -5 ± 11). Peak and page faults the same. The branch is `speed-place-once`.
  **Taken up again, 2026-12-26, #594:** `instructions:u` shows what wall time could not. Each character of the project's folder cost
  1.5 M instructions of a medium build (4,133 M at 54 characters, 4,297 M at 163), most of it in `rojo.is_clean` (90,000 calls, 84 M)
  and `project.fits`. The place worked out once, one look at a path instead of two to six, and equal names asked first: small -1.27 %,
  medium -2.41 %, small with Flamework -0.84 %, same Luau. Telling a clean path by three searches instead of byte by byte
  was not faster: 790 to 1,630 instructions a path against 430 to 1,250. The branch (eb020dc9) against 588830fb, GitHub's programs:
  small -1.55 %, small with Flamework -1.04, medium -2.80. With #593 as well: -3.99, -2.32, -4.68; 24 turns of cycles on small: program
  -4.5 % (-6.5 to -2.3), kernel -3.8 % (-8.1 to -1.4).
  What #550 (the sources that packages lead to) costs a project without such packages, counted on top of #594, one core, 3 turns that
  differ by less than 0.01 %: small +0.09 % (2,376.8 to 2,378.9 M instructions), medium +0.12 % (4,304.3 to 4,309.3 M). Without #594 it was
  +0.22 and +0.40 %. Of what is left, 1.0 M on small and 3.2 M on medium is one question `Router.route` asks for each import, whether the file
  lies under the sources; the rest is 0.04 % on both. Left as it is. Three other ways to write the loop of `is_clean` (100,000 calls,
  31 characters) took 86.7 to 126.4 M instructions against 68.2 M for today's, so that loop stays too.
- **Where imports lead in Roblox, asked once for each module** (#624), 2026-12-27. `Router.place` was 91 of 3,858 M instructions of medium. 78 % of its
  questions were repeats: 2,690 imports lead to 601 modules (small 845 to 202, large 11,042 to 2,408), and of `route`'s 76 M only 2 depend on both
  the module and the file that imports it. Each module worked out once for a loop over files, against 40f4a876, GitHub's programs, one core:
  small -0.71 %, small with Flamework -0.43, medium -1.27, medium with Flamework -0.95, large -1.72, same Luau. Several cores not measured.
  On `main` since ca89d5a7. The same random edits by it and by the `main` before it, each over its own last build, gave the same on three projects of 30 to 40
  steps and the 58 golden ones; 125 of 126 public projects come out as stock's, as before.
- **Three small savings in reading a project**, (#736), 2026-12-27. Against c96f36fb, one core, `instructions:u`, 15 turns (large 5), all
  built the same way. (1) To tell a module, look only at words that begin a statement: small -0.50 %, medium -0.28, small with Flamework -0.35,
  medium with Flamework -0.21, large -0.09. (2) A set beside the project's list of files, which was searched for each file and so grew
  with the square: -0.02, -0.10, -0.01, -0.07, -0.61. (3) The joining of plain paths, next line: -0.16, -0.33, -0.11, -0.25, -0.46.
  Together -0.68, -0.71, -0.47, -0.53, -1.16, and the same again on b7cbb400. Same Luau on all five. Time not measured: the machine was busy.
  On `main` since 878e0f0. The same random edits by it and by the `main` before it left the same: 2,165 edits in 77 projects.
- Joining two paths that are plain already without taking them apart (`rojo.join`), 2026-12-27: dropped at first, taken along with the two above. Against 8545cbca, one core, `instructions:u`, 3
  turns: small -0.17 %, medium -0.35, small with Flamework -0.11, under the bar of 0.2 % on small. A first form gave -0.20 % and a wrong
  place for `b/a:b.ts`, a name that reads like a drive; asking for that cost what is missing.
  Whether a path is plain, by three searches instead of byte by byte, counted again in a program of its own, instructions for a path of 30, 60, 80 and 102
  characters: 331, 663, 879, 1,123 byte by byte; 926, 946, 835, 752 by searching. It wins only from about 80 characters on, so the loop stays.
- The packages' declarations parsed in two parts at once, 2026-12-27: no gain on Linux. Against 8545cbca, three cores, 40 turns by the clock: small -3.9 %
  (-7.8 to +4.4), medium +1.3 % (-4.5 to +5.0); peak memory +4.3 and +4.7 %, instructions +0.5 and +0.25 %. With one core nothing changes. Same Luau.
  On Windows, 42 rounds: small -6.1 ms (-10.6 to -1.9), medium +0.3 (-8.9 to +11.3), peak the same; the bar was 8 ms on both. Dropped (eaa376a9).
- Each `package.json` read once in a build (#651), 2026-12-27: right, but dropped. Reads up to the first Luau 101 to 17 on small and medium, instructions -0.05
  and -0.03 %. By the clock on Windows, 80 rounds: small -2.0 ms (-5.2 to +1.7), medium -5.0 (-10.2 to -0.1), the same program again +0.5 and -2.5. The bar was
  3 ms on both.
- Writing the 2,401 files of large, with a small C program of its own, ext4, 11 runs, medians: 95 ms on one thread, 108 on two, 109 on
  four, with 95, 170 and 231 ms of CPU. So several threads gain nothing. Written to names beside them first and renamed at the end,
  the renames take 36: at best 59 ms less, if a core is free to write while files are still lowered, and 36 more on one core.
- The checker's tables from a node to what is known of it (`node_prop`, `node_want`, `node_sig`) as rows in pages of 256 nodes instead
  of maps: too little, dropped. Main 2bce80db with and without, full builds, one core, by the processor's counters, 48 turns, medians
  of the differences with their 95 % interval, cycles in user mode and kernel together: medium -1.5 % [-3.3 to -0.4] (the same program
  again +0.2 % [-2.4 to +2.8]), small -0.4 % [-2.6 to +0.6]. Instructions -0.15 and -0.17 %, page faults the same within the noise. By the
  clock it was -27 ± 15 ms of 921 on medium (30 rounds) and nothing on large and small. The bar was 2 % on medium. With several cores
  only a first form of it was timed: nothing shown, and 19 MiB more on large. The branch is `speed-node-rows`.
- The comments of the packages' global declarations left out once a file is read, with all line breaks kept (on `main` by #599; then
  on top of #572, against #572 alone). Full builds, one core, 24 turns, peak: small 88.3 to 83.3 MiB (mean of the pairs -5.2 ± 0.2),
  medium 119.6 to 114.5 (-5.0 ± 0.4), on a system that gives huge pages by itself; a first form of it without those: 84.2 to 80.6 and
  113.2 to 109.8. Instructions +0.18 % on small and +0.10 % on medium, cycles -1.9 % [-4.5 to +2.7] and -1.1 % [-3.0 to +4.1], where
  the same program again gave -0.6 and +0.3 %: nothing slower is shown, and nothing faster either.
- What made the first form of it dear (+1.87 % instructions on small): five searches for a text in each of 12,000 gaps, as
  `std.bytes.find` prepares itself anew at each call. One `find_byte3` and one `count_byte` do the same. After that it was the growing of
  the new text, slices of a `str` (they check for whole characters, those of its bytes do not) and overflow checks for each token.
- `perf stat -e instructions:u` gives the same number to 0.01 % for the same program and work, also beside other jobs. Callgrind gives
  others, as it runs other forms of the C library's functions: +1.87, +0.48, +0.22 % there were +1.78, +0.34, +0.18 % here. Not in one table.
- Where cycles go in a full build, alpha.5, one core, samples of 24 builds, medium (small much the same), % of the cycles and instructions a
  cycle: check 53.8 at 1.31, lowering 13.5 at 1.00, parsing 7.2 at 2.39, binding 6.2 at 0.99, scanning 1.4 at 2.73, control flow 1.1 at 1.01,
  printing 0.8 at 1.64. Lookups in maps with their hashing, over all steps, are 12.8 % of the cycles and 9.9 % of the instructions;
  `Types.intern`, whose keys are texts, is 2.05 % at 0.56. `lower.usage` is 0.49 % at 0.33.
- The binder's wait for the memory of a node at its first look: 0.22 % of a build, 0.6 % with all that its walk waits for. Not worth a change.
- `perf record` with a sample every million events is of no use here: the kernel stops at 2,000 samples a second and drops the rest where the program
  is busiest. Every 3 million cycles or 7 million instructions stays below that; `perf report --stats` tells of `THROTTLE` when not.
- Lists and sets made on every call and hardly used, on `main` by #599 (#597, against 588830fb, one core, `instructions:u`; small, small with
  Flamework, medium): `Types.finds` compared with a list of one item, made for each type a search comes to, -0.97, -1.01, -1.02 %;
  `Types.with_names` copied and sorted the members of every new union, and in about 80 % of the calls none had a name, -1.23, -1.15, -1.14;
  the two sets of a search, mostly never filled, -0.64, -0.68, -0.56. Together **-2.83, -2.84, -2.73 %**. Cycles in 24 turns -2.2, -1.2, -1.4 %,
  none beyond the noise; the peak the same.
- Unions and references looked up by a hash of their numbers and compared with the members the type holds, in place of a text with these
  numbers (#601, draft): -1.99, -2.05, -1.82 % of the instructions against 588830fb. Cycles and peak not measured yet. A first form gave the
  right types and did 8.2 % more: all references without arguments had one hash. So count the instructions of such a change first, and test
  how far a hash spreads.
- Who asks the maps, alpha.5, one core, small, small with Flamework, medium: all lookups 7.5, 8.0, 8.5 % of the cycles. Of `Types.intern`'s 79,838
  lookups on small 77 % find a type that is there. Not taken up yet, % of the cycles now: strings and numbers by a text key 1.24, 1.40, 1.70; looking a
  name up in its scopes, with the hashing, about 1.05, 1.50, 0.77 (see below); `bases_of` asking for the same key twice about 0.8,
  0.7, 1.0, less since #556. The names perf and callgrind give to functions that were folded into one differ: match them by address.
- Tried and left out: a name hashed once for all scopes it is looked up in, not once for each, and its alias asked for once, not up to three
  times (`Bound.find_way`, on d2a85095). Instructions, one core, small, small with Flamework, medium, medium with Flamework: -0.14, -0.19, -0.09,
  -0.13 %. Names are short and an empty map answers before it looks, so hashing again costs little; the look-ups in full maps are what is left.
- **The words of the language told once, in the scanner** (#637, #638, on `main`), 2026-12-27. The parser asked for the same words by their letters over and over: a
  name went through the lists of 36 reserved words, 15 modifiers and 9 words of strict mode, some several times. Now a token keeps a number.
  One core, `instructions:u`, against 1346c464, small, small with Flamework, medium, medium with Flamework: **-8.50, -6.33, -5.63, -4.55 %** together, -5.71, -4.24,
  -3.79, -3.07 for the first. Cycles in 24 turns: -4.1, -1.4, -0.8, -2.3 %, the intervals up to 5 % wide. The peak stays.
- Three small ones behind it (#724, on `main`), each against the one before, same games in the same order. The end of a name by a table of the 256 bytes: -1.07, -0.82, -0.71,
  -0.58 %. No list for a union that has one type: -0.65, -0.45, -0.37, -0.28. Two bytes looked at before white space is searched: -0.59, -0.47, -0.41, -0.35.
  A first loop over a name took 9 instructions a byte, as escapes and letters beyond ASCII were dealt with inside it; with these in a function
  of their own, never inlined, it takes 6. A rare case inside a hot loop costs also where it never happens.
- Signatures not asked for where a type cannot have any (#621, against c8eaf52e): -1.35, -1.03, -1.70, -1.35 %. Of 11,900 comparisons of a value with what is
  wanted on medium some 1,300 had a signature on both sides. A name compared only with the keywords that begin as it does (#622, against
  ea107415): -0.31, -0.22, -0.45, -0.34 %.
- Instructions compare only between programs built the same way: one built here and one built by GitHub from the same commit differ by more than these gains.

## Flamework

- The second check needs a fresh checker that asks in the same `turns` as the first, and the first round must check every
  file: skipping one changes the order types are made in. How much of the cost over plain that is was not measured.
- 2026-12-24, Linux, d8ebf9c, `--cores 1`, clock timers per stage (no sampler), ms, medium with Flamework
  (583 files): library and parse 113-169, imports 124-131; first check in `turns` 822-1393, of it binding 80, Flamework's
  own work (view, transform, forget) 75-110, `complete` 20; parse again of the 99 changed files 65; second full check
  1056-1233; lowering 285-309. Plain medium: check 913-1040, lowering 271, 111 MiB against 121 MiB with Flamework at one
  core (197 MiB was measured with several groups). Large (2388 files, 369 changed): first check 2.9-3.1 s, second
  3.5-4.1 s, lowering 1.1-1.3 s, imports 0.6-0.7 s. So the extra second is the second check, not Flamework.
- Flamework changes 99 of 583 files (369 of 2388), and only 3 more import one of them, in however many steps: services,
  controllers and components are reached by nobody. A file whose text and everything it reaches is as before has the
  Luau it has with the first checker, which is what `Held.remake` rests on too. Taking: the first checker lowers those
  before the second reading, and the second check is `check_some` of the rest. Medium: 194 ms for 481 files, then 475 ms
  for the other 102, instead of about 1.4 s. Large: 1.0 s + 0.9 s instead of about 4.8 s. Same bytes on both games.
  Not when the last build's Luau is all there (`remake` keeps it more cheaply), nor with `declaration`, nor when anything
  is to be said: then the whole second check runs as before.
- The second `rewrite` for silenced errors cannot be cut by running the stubborn one first: when any diagnostic is left,
  the verdict and the wording must come from the plain one. Only forking the checker at the first problem would save the
  turns before it. Not worth it yet.
- A partial transform that is sure to give the bytes of a full build: none is known. What Flamework writes depends on the
  order of the whole program in three ways: union members and literal values by when their
  types were made (`Order.first` ranks a literal by its first mention anywhere), identifiers by when they are asked
  (every mode: `flamework.build` lists them in that order, and short, tiny and obfuscated hash the count), and the dice.
  An example, in a project with Flamework: an unimported leaf `aaa.ts` goes from `export const leaf = 1` to
  `export const leaf: string = "apple"`, and `zzz.ts`, which it does not reach, goes from `t.literal("zebra", "apple")` to
  `t.literal("apple", "zebra")`, in stock 1.3.2 as in Bloodmoon. The benchmark game has such lists in `client/network.ts`.
  To know the new order one needs the first moment the new full check makes each member, and what a turn makes depends on
  what the turns before left cached, also of files it only reads into. Recording each turn's types and comparing can at
  best show "the same", still costs every turn up to the first that reads the edited file, and fails on any edit that
  adds a literal (the benchmark's own `const benchmarkEdit = N`). Being sure would need a trace of every cache of `check/`
  in every build. So the first check stays whole: an edited file costs that check (about a plain check) plus Flamework's
  own 0.1 s, and what comes after it is partial already (#200).
- Globs on Linux (`games.mjs` globs, 12 of 14): stock 1.3.2 run on Linux gives the same order as Bloodmoon, 14 of 14.
  The expected files were made on Windows; `glob` follows the order the system lists a folder in. No bug.
- After #223, medium full, ms: Flamework's own work 65-110, parse again 55, second `check.start` 72-100 (binding about
  65, flow graphs 13), `check_some` of the 102 changed files about 330. Large: own work about 250, parse again 200-260,
  second `check.start` 190-220 (binding 170-250, graphs 45-80), `check_some` of 369 files about 650. Plain large 5.6 s,
  with Flamework 7.1 s.
- Leaf edit, medium, same binary before and after (the cache is keyed by the compiler's stamp: another binary makes a
  full build): first check 0.77-1.15 s of 2.1-2.4 s. Skipping the first check of files without macros, decorators or
  Flamework's calls is not sure: the `aaa.ts` above is such a file, and it changes another file's `t.literal`.
- Release build with profile data (Linux; figures to come). `blood build --pgo generate=DIR`, run, `llvm-profdata merge`,
  `blood build --pgo use=FILE` work on Linux with Blood 0.0.19 and 0.0.22, each variant with its own entry in the store.
  **For Blood:** a `BLOOD_CC` whose file is not called `clang...` (a wrapper `cc.sh` that runs Clang) loses `--pgo` and
  `--lto` without a word: no `-fprofile` or `-flto` reaches Clang and the exit is 0, also in 0.0.22. The same wrapper
  called `clang`, with `ld.lld` and `llvm-profdata` beside it, keeps both. So never trust a build with `--pgo generate`
  before its program has left a `.profraw`.
- `llvm-profdata merge` takes an empty `.profraw` and exits 0; look at "Total functions" of `llvm-profdata show`.
- Memory settings, Linux, Blood 0.0.19 program, single runs on a busy machine, so only the counts are sure: the runtime
  gives back 16 KiB slab chunks with `madvise(MADV_DONTNEED)`, 672 calls on medium and 1,867 on large, both with
  Flamework. A few ms are to be expected of 3 to 11 s from it, not measured: no reason to ask for a change in Blood. One glibc arena
  (`glibc.malloc.arena_max=1`) with `--cores 4` on large plain: 8.8 -> 12.7 s CPU, 318 -> 299 MiB, so leave the arenas alone.
  `LDFLAGS` and `BLOOD_LD` had no effect on a Linux link with 0.0.19, so no other malloc can be linked that way.

## Several cores

- 2026-12-24, Linux, medium plain, e030d7c, against one core (1.58 s, 111 MiB): two cores 1.24 s, 1.26x CPU, 1.20x memory; three cores
  1.14 s, 1.28x CPU, 1.38x memory. Limits for a default: 1.25x CPU, 1.33x memory. Three separate one-core builds
  side by side do not slow each other: it is the program. Suspected, not shown: types that several groups work out again.
- One group costs 16 to 17 MB before it checks anything. `Bound` cannot be lent read-only to several threads in Blood
  today, so each has its own.
- `GLIBC_TUNABLES` for the arenas and top pad: nothing reliable, also with several groups. Huge pages help a little; that is
  the machine's setting, not ours.
- 2026-12-24, Linux, medium plain, d8ebf9c, timeline with marks (`std.sys.Clock`, per-thread `heap_allocs`). Before the groups,
  all on one core but parsing: packages 120 to 170 ms (own files parsed beside them), `read_program` 65 ms, 40 ms more,
  `check.start` 85 to 150 ms. Split by nodes, the three groups need 1.20M, 2.36M and 1.56M allocations to check
  (1.20M, 1.72M, 1.40M for the same files on one core): the middle one, the client's UI, is the critical path, and its
  lowering (0.45M) comes after it. The first finishes checking at about 40 % of the slowest and waits for it before
  `complete` and lowering.
- What groups work out again, 3 groups against one core (2 / 6 groups in brackets): declarations of the packages whose
  types are made (`ops.met`) 1,338 → 2,646 (2,065 / 3,343), their symbols with a type 907 → 1,880, their member lists
  1,082 → 2,365. The project's own declarations: x1.11 (x1.06 / x1.15). Types made 40.6k → 59.2k. Allocations of
  checking +19 %. Lowering is not done again: file by file it costs what it costs on one core (+0.8 %). So it is the
  packages: cutting groups by imports can save little, a common first part can.
- Kernel time, medians of 7, no other build of ours beside it: one core user 1.56 s, sys 0.21 s; three groups user 1.95 s, sys 0.81 s
  (0.5 to 2.6). Two calls cost 30 to 60 times more once several threads run (TLB shootdowns in the VM): glibc's heaps for
  the other threads grow by `mprotect` (1,250 calls; with `glibc.malloc.top_pad=67108864` 12 calls and sys 0.50 s), and
  Blood's runtime gives back 16 KB slab chunks with `madvise(MADV_DONTNEED)` (`std.rt.slab_chunk_drop`,
  `slab_abandon_all`, `slab_retire`: 780 calls, 506 on one core). For Blood: keep or batch freed slab chunks.
  `BLOOD_RT_NOCACHE=1` drops the madvise but costs more user time. Windows has neither, which may be why #169 saw +7 % CPU there.
- `server/content/brains.ts` alone is 15 % of checking: no split by nodes evens that out.
- How early one core meets the packages, medium (large): after 3,000 nodes of the program 43 % (28 %) of the declarations
  whose types it will make, after 6,000 60 % (38 %), after 12,000 61 % (39 %); 12 % (3 %) of checking done by then.
  Large repeats less: its checking is x1.05 in 3 groups.
- Weights from the files alone do not even the groups out on medium: with JSX at 3 or 4 nodes, or literals at half,
  the costliest of 3 groups stays 1.16 to 1.19 times the mean (1.18 by nodes); split by the true cost it would be 1.00.
  Ranges given out at run time would, but give up "never from how busy the machine is": not decided.
- Printing is 39 of 359 ms of lowering on medium, 67 of 815 on large: not worth a core of its own.
- **Tried and dropped: a common first part.** The first group checks the program's first files alone (a twentieth of it, or
  6,000 nodes), and the other groups begin from a clone of its checker. It does what it should: 10 % fewer allocations of
  checking on medium, large repeats 1.02x instead of 1.05x. But nothing shows in the time, and memory gets worse, as every
  clone carries the common part. Against 3 groups without it (Blood 0.0.19, medians, interleaved): user time on medium
  -11 %, -1.5 % and, in the longest series (15 runs), +9 %, with wall 1.231 → 1.431 s; large 3.786 → 3.989 s and
  3.665 → 4.123 s; peak on medium 152 → 159 MiB, on large 1.37x → 1.42x one core. Not worth trying again unless a checker
  can share what it has made instead of copying it.
  The series that gave -1.5 % on medium and 3.665 → 4.123 s on large may have run beside other builds: do not rely on it.
  The others say the same.
- Noise: the very same work on the first group's thread took 0.22 to 1.26 s of CPU from run to run, and its minimum is
  what one core takes. With several threads a median cannot judge 5 %: compare minimums too, and do 15 runs or more.
- 2026-12-25, Linux, plain games, 3871d9f7 with `--cores N`, medians in turns, as ratios to one core (time / CPU / peak). Large, 11 full
  builds: two 0.77 / 1.11 / 1.16, three 0.68 / 1.25 / 1.33, four 0.71 / 1.49 / 1.42 (one: 225 MiB). Hub edit on large, new process,
  9 runs: two 0.81 / 1.21 / 1.27 (219 → 279 MiB); watch mode, 8 runs: 0.80 / 1.13 / 1.29 (261 → 336 MiB). Medium, 11 full builds: two
  0.85 / 1.49 / 1.22. So two groups for large programs only: #463, a draft. The size where they begin to pay is not measured.
- **Never compare seconds of two series on a rented machine.** The same program (3871d9f7) took 6.16 s for a full build of large in the
  night and 2.64 s the next morning; other programs ran beside it both times, and what slowed the machine is not known. In one series, in turns, the ratios hold: two groups
  0.77 / 1.11 then, 0.74 / 1.07 on af283052 (4 builds each). Keep a fixed program in every series as a check.
- How glibc hands out memory, set by environment from the start of the program, full builds of large on af283052, 6 of each in turns with the
  usual setting, **a busy machine (load 3 to 12): a first direction, the CPU is only a hint**:

  | groups | setting | peak | median CPU |
  |---|---|---|---|
  | 2 | trim threshold 64 MiB | 260 → 240 MiB | 2.79 → 2.87 s |
  | 2 | 2 arenas, trim threshold 64 MiB | 256 → 226 MiB | 2.97 → 3.02 s |
  | 2 | 1 arena, trim threshold 64 MiB | 260 → 228 MiB | 3.15 → 3.16 s |
  | 1 | trim threshold 64 MiB | 216 → 203 MiB | 2.62 → 2.69 s |

  With one group that is no clear win, so it was left out.
- Setting any of these thresholds also stops glibc from raising the other: with the trim threshold set at the start, blocks from 128 KiB on
  always go back to the system. Set where a build splits, that limit may have grown while files were read, so the saving may be smaller
  there, and both have to be set. Not measured. It is not built either: Blood lets a C function (`mallopt`) be provided only in `main`, and
  to hand it down to the split some 13 functions and over a hundred `provide` lines of tests would have to name it.
- **Two groups from 12,000 nodes of the program's own code, three from 40,000**, measured with a program of #463 whose split can be set (b3f58113), full builds
  in turns in a new process, load 2 to 4, medians of 15 (100 files), 11 (small), 9 (medium), 4 (large). Wall / CPU / peak against one core:

  | | nodes | 2 | 3 | 4 |
  |---|---|---|---|---|
  | 100 files | 24,185 | 0.84 / 1.23 / 1.11 | 0.89 / 1.51 / 1.28 | |
  | small | 54,280 | 0.78 / 1.20 / 1.19 | 0.80 / 1.53 / 1.33 | 0.76 / 1.55 / 1.49 |
  | medium | 113,246 | 0.79 / 1.19 / 1.27 | 0.67 / 1.28 / 1.39 | 0.67 / 1.45 / 1.56 |
  | large | 374,938 | 0.79 / 1.13 / 1.18 | 0.65 / 1.18 / 1.30 | 0.62 / 1.45 / 1.43 |

  A fourth group wins nothing certain at 171,000 and 243,000 nodes. On large that is being measured again.
- **How the files are split** matters on large only. With four groups, medians of 8: as many nodes in each 1,646 ms, by characters with nine tenths of a fair
  share for the first group 1,483, with a whole share 1,546. Dealing files out in small pieces wins nothing more.
- **Memory that is touched for the first time is most of the time in the system.** Large, one core: 47,420 page faults, 0.36 s. Four groups: 79,077 faults,
  0.6 to 1.0 s. A group more is paid in time for its memory too.
- **Tried and dropped: letting glibc's heaps grow by 64 MiB at a time** (`MALLOC_TOP_PAD_`). A first series showed 12 % less on large, a second one an hour later
  1 % (1,700 and 1,679 ms). In the first the system had free blocks of 2 MiB to give (51,407 and 34,091 faults), in the second none (79,077 and 79,225).
  That alone shifts a series by about 10 %, so keep the page faults beside the times.
- **Dealing the files to groups at random finds what one split hides.** On a42909a6, before #485, six ways of six crash on the benchmark game. On 8d1da11f,
  7,160 comparisons with one core over 140 ways show no difference in files, errors or their order (`golden/dealt.mjs`, #509).
