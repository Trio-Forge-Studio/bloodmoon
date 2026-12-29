# Rules of a project's own: a design

A design of 2026-12-24 for [the linter](lint.md). Its first two steps are [built](#what-to-build-in-order), and
[lint.md](lint.md#rules-of-your-own) says how to use it. [What is decided](#decided) stands near the end. The words "measured" and "cited" say where a
figure is from; [the last part](#how-the-figures-were-made) says how it was made.

## In short

A project should be able to forbid what only it forbids. There are three ways to let it:

| | 1. Patterns in the settings | 2. Programs in a sandbox | 3. ESLint plugins through Node |
|---|---|---|---|
| A rule is | TypeScript with holes, and conditions | A function in TypeScript | A plugin that exists already |
| Can use our types | yes | yes | no, unless we imitate TypeScript's own |
| Reach | about 4 in 10 of the rules we looked at | all that look at one file | all |
| Time for 3 rules, 594 files (prototypes, measured) | 0.5 ms | 5 ms | 7 s without types, 16 s with |
| Adds to the program | our own code | about 0.9 MB of C++ (Luau) | nothing, but needs Node |
| A bad rule can | give wrong advice | the same, and be stopped | do all that you can do |

**Decided: 1 first, after the general rules. 2 later, with Luau, once people bring rules that patterns cannot
write. Not 3.** Speed does not decide between 1 and 2: both are small beside a full build of the
same game, which took 1.8 s. What decides is what each costs to build, to keep and to trust.

- Patterns do the common case, need no new dependency, and are safe in a repository somebody cloned.
  A type condition is one line. oxlint and ast-grep cannot do that today, and oxlint says so.
- The rest needs a real program. The good form is TypeScript that Bloodmoon compiles to Luau and runs
  itself. We wrote the three examples below that way, and today's Bloodmoon compiles them. `bloodmoon
  test` is going to have the same engine, Roblox's own Luau [[11]], so its cost in C++ is paid there. What
  is left is the interface: names for nodes and types that we may never change. Real rules that patterns
  cannot write have to justify that, and they tell what the interface needs.
- A project that wants an ESLint plugin can run ESLint beside `bloodmoon lint`, as it does now.

**First step:** one pattern, one type condition, one message, no fix. See [the end](#the-first-step).

**What speaks against doing much:** of 80 public roblox-ts projects, 62 have ESLint settings, and none
of those uses `no-restricted-syntax` or a rule of its own (counted). Studios with closed code may
differ. We cannot see them. This is one more reason to begin with the small option.

## The three examples

Each is a real problem in Roblox code. The counts are from the same 80 projects, 3,571 files. They count
code of that shape, which is not always a mistake.

| Rule | Why | Needs | Found |
|---|---|---|---|
| `game/no-player-key` | `map.set(player, …)` keeps a player who left in memory. Use `UserId` | the type of the key: nothing in the text says "player" | 33 `Map<Player, …>` or `Set<Player>` in 15 projects |
| `game/parent-last` | `new Instance("Part", parent)` is slower than setting `Parent` last. The comment on it in `@rbxts/types` says to avoid it | a fix | 33 in 10 projects |
| `game/keep-connections` | In a class with `destroy`, `event.Connect(…)` whose result is dropped can never be disconnected | the statement, its type, and the class around it | 31 in 5 projects, of 591 dropped connections |

Later, with the rules built, we read what the three find. Each reports much that is fine, since a pattern cannot see the
rest of the file or the next statement: [lint-examples.md](lint-examples.md#what-fell-out) says more, and has rules that
do better.

A fourth is common: `shared/` must not import from `server/` (11 imports in 6 projects). That should
be a built-in rule with options, not a custom one. Bloodmoon knows which file an import means, so
it can compare files, where ESLint's `no-restricted-imports` compares the text of the import.

## Option 1: patterns

### What a rule looks like

```jsonc
// bloodmoon.json
{
	"lint": {
		"own": {
			"game/no-player-key": {
				"find": "$MAP.set($KEY, $VALUE)",
				"types": { "$KEY": "Player" },
				"message": "$KEY is a Player, and stays in memory after leaving. Use $KEY.UserId."
			},
			"game/parent-last": {
				"find": "const $NAME = new Instance($CLASS, $PARENT);",
				"fix": "const $NAME = new Instance($CLASS);\n$NAME.Parent = $PARENT;",
				"message": "Set Parent after the other properties."
			},
			"game/keep-connections": {
				"find": "$EVENT.Connect($$$);",
				"types": { "$EVENT": "RBXScriptSignal" },
				"inside": "class $_ { destroy() { $$$ } }",
				"message": "Nothing keeps this connection, so destroy() cannot end it."
			}
		},
		"rules": { "game/parent-last": "warn" }
	}
}
```

- **Holes.** `$NAME` in capitals stands for one expression, name or type. The same hole twice must be the
  same code. `$_` is a hole nobody asks about. `$$$` stands for any number of arguments, statements or
  members. ast-grep and Semgrep write holes nearly the same way. All of these are ordinary names in
  TypeScript, so our parser reads a pattern as it is. `$print` is not in capitals and stays `$print`,
  which `rbxts-transform-debug` needs.
- **`find`.** With a `;` at the end it is a statement, so `$EVENT.Connect($$$);` only finds a call whose
  result is dropped. Without, it is an expression. White space, comments, quotes and parentheses
  around an expression do not count.
- **`types`.** Any type that TypeScript can write: `Player`, `Player | undefined`,
  `import("@rbxts/react").Element`. The hole fits when its value could be assigned to that type
  (`c.assignable`). `any` never fits, or each `any` would be a finding.
- **`inside`, `not inside`, `has`, `not has`.** The nearest node around it that the pattern fits, or any
  node in it. In a class pattern, `$$$` between members is understood: the class may have others.
- **`elsewhere`, `not elsewhere`.** Any node of the file but what was found. Built later, [for two rules](#elsewhere).
- **`text`.** A regular expression for the text of a hole. Blood's package `regex` has engines that do not
  go back over the text, and needs no rights, so a bad expression cannot hang the linter.
- **`files`, `not files`.** The patterns that `ignores` has.
- A rule may have a list of several such objects. The first that fits a place wins.

The `$` of the fix stands for the source text of the hole. Later lines get the indentation of the
first.

What others do:

| | Types | Fix | Written as |
|---|---|---|---|
| ESLint `no-restricted-syntax` [[1]] | no | no | selectors over node names: `CallExpression[callee.name='wait']` |
| ast-grep [[2]] | no: "type information" is on its list of what it lacks [[3]] | yes | code with holes, in YAML, with `inside`, `has`, `follows`, `precedes` |
| Semgrep [[4]] | `metavariable-type`, for TypeScript too, marked experimental | yes | code with holes, in YAML |
| Biome, GritQL [[5]] | none documented | yes, "safe" or "unsafe" | a language of its own, code in backticks |
| `prefer-pattern-replacements` of a Roblox plugin [[6]] | no | yes | `UDim2.fromScale($x, $x)` becomes `scale($x)` |

The last one was written by a roblox-ts developer for roblox-ts code. So somebody wanted this enough to
build it.

We take ast-grep's form and add types. We do not take GritQL: it is a language to learn, and Biome itself
says that it does not support all of it. We do not take selectors: the author has to know the names of
nodes, and each of ours would become a promise.

### Testing

The rule carries its examples:

```jsonc
"valid": ["new Instance(\"Part\")"],
"invalid": [{
	"code": "const p = new Instance(\"Part\", game.Workspace);",
	"fixed": "const p = new Instance(\"Part\");\np.Parent = game.Workspace;"
}]
```

`bloodmoon lint --test-rules` compiles each with the project's own packages and compares.
`compile_apart` already compiles many small files with one reading of the library. A second command,
`bloodmoon lint --find '$MAP.set($KEY, $VALUE)'`, shows what a pattern finds before anything is
written down.

### Speed

Measured with a prototype in C++, over the tree of the benchmark's medium game (594 files,
144,544 nodes): 3 rules take 0.5 ms, 30 take 1.0 ms and 300 take 6.9 ms. A full build of the same game
took 1.8 s in the same series. Rules are sorted by the kind of node they start with, so most
nodes are never compared with anything. Ours will be slower than that prototype, as our nodes are
larger and some conditions ask the checker. Ten times slower would still not be noticed.

Asking for a type is cheap because the checker has it: `c.node_ty[id]`. `assignable` costs more, so it
runs last, and only where the rest of the pattern fits.

### What it cannot express

- Counting and comparing: "at most five hooks", "each `useProfile` has its `stop`".
- Following a value: "this connection is stored but never disconnected". `game/keep-connections` finds
  the dropped ones only.
- Names: whether an import is used, whether `Instance` is Roblox's or a local of that name.
- Several files at once.
- Messages that are worked out.

How much is left? We read the descriptions of the 62 rules in the Roblox plugin of [[6]]. By our reading,
about 23 can be written as patterns with the conditions above. Among them are `no-print`,
`ban-instances`, `no-color3-constructor` and `prefer-idiv`. Most others are about React hooks, naming with
exceptions, or counting. Another reader may get another number, by a few.

### What it costs us

- `packages/lint/src/pattern.blood`: read a pattern, compare it with a node. The comparison needs a line for each kind
  of node, because `add_children` puts arguments, type arguments and callee in one list, and `$$$` has
  to know which list it stands in. There are 122 kinds. We can begin with twenty, and refuse
  patterns with others by name.
- Type conditions: put the types of all rules in one hidden file of the program, as
  `type T1 = Player;`. The checker then resolves them as any other code, and says itself when a name
  does not exist. No second way to read types.
- `Active.rule` is an enum today, and `Look.report` asks the enum for its name. A custom rule is not in
  the enum. `Active` has to carry the name and whether it needs types. This is easier before there are
  thirty built-in rules than after.
- Places in `bloodmoon.json`: errors there have no line today, as the JSON reader keeps none. An error in a
  pattern needs one.
- To keep: the pattern language is a promise to users. A new kind of node needs a line. That is all.

### Safety

A pattern runs nothing, opens nothing and always ends. Three details need care:

- `$$$` twice in one list can take time that grows with the square of the list. Allow one per list.
- A message goes to a terminal. Take control characters out of it, or a rule could rewrite the screen.
- `--fix` writes what the rule says into the source. That is the repository's own code, but the person
  should see it: `--fix` already names the rules, and the change is in `git diff`.

## Option 2: programs in a sandbox

### What a rule looks like

One file in the project, `lint/rules.ts`, named in the settings:

```ts
import type { Class, Node, Rule } from "bloodmoon/lint";

export const noPlayerKey: Rule<"Call"> = {
	on: "Call",
	see(node, at) {
		if (node.callee.kind === "Member" && node.callee.name === "set" && node.args[0]?.type.is("Player")) {
			at.report(node, "a Player as a key keeps the player in memory: use player.UserId");
		}
	},
};

export const parentLast: Rule<"New"> = {
	on: "New",
	see(node, at) {
		if (node.callee.text !== "Instance" || node.args.size() < 2) return;
		at.report(node, "set Parent last", `new Instance(${node.args[0].text})`);
	},
};

function classAround(node: Node): Class | undefined {
	let up = node.parent;
	while (up && up.kind !== "Class") up = up.parent;
	return up;
}

export const keepConnections: Rule<"Statement"> = {
	on: "Statement",
	see(node, at) {
		const call = node.expr;
		if (call.kind !== "Call" || !call.type.is("RBXScriptConnection")) return;
		if (call.callee.kind !== "Member" || call.callee.name !== "Connect") return;
		const owner = classAround(node);
		if (owner?.members.some((m) => m.kind === "Method" && m.name === "destroy")) {
			at.report(node, `keep the connection of ${call.callee.text}: destroy() cannot end it`);
		}
	},
};
```

The fix of `parentLast` is cut short here: the real one also writes the second line. This is not a
drawing. We gave this file and a small declaration file to Bloodmoon (commit f0aed93), which checked its
types and compiled it. We then ran that Luau in our prototype.

Our first version of `keepConnections` was wrong. It asked only for the type of the call, and so it
reported `this.janitor.Add(signal.Connect(…))`, where `Add` gives the connection back. The pattern had
it right, as it has to name `Connect`. It found 22 places where the same rules in the other prototypes
found 18, and only that showed it. A rule needs its examples, whichever option it is written in.

The author writes the language of the game, with completion in the editor, and gets type errors
from `bloodmoon lint` itself. That is the point of this option over every other linter: no other
language, no build step, no Node.

### Which engine

| | Luau | JavaScript (QuickJS-ng) | WebAssembly | `pkg/lua` |
|---|---|---|---|---|
| An author writes | TypeScript, which we compile | TypeScript, whose types we would have to remove | Rust, AssemblyScript or Blood, with a compiler to install | Lua 5.1 |
| It is | C++, MIT | C | C, for small interpreters | Blood, no foreign code |
| Adds, measured on Linux | 0.85 MB | 1.04 MB | not measured | not measured |
| 3 rules, measured | 5 ms | 12 ms | not measured | not measured |
| Limits | time through a callback, memory through its allocator | the same | the same, by design | steps, depth and memory, built in |
| Also useful for | `bloodmoon test` | running parts of ESLint plugins | nothing we plan | nothing we plan |

**Luau** fits best. Our compiler makes it, its authors make it for untrusted scripts, and they promise
that source code cannot break memory safety [[7]]. They do not promise that a script ends, so time and
memory are our work. Measured: an endless loop with a `pcall` around it, which tries to swallow the
error, stopped after 100 ms with a limit of 100 ms. A limit in steps is better than one in time, because
a rule then stops at the same place on every computer. Luau's callback allows that too [[11]].

**`pkg/lua`** looks like the easy way, and is not. It is a Lua 5.1 interpreter in Blood, of about 8,700
lines, marked early. It has no rights at all and limits on everything, so it is the safest of the four.
But we write Luau, not Lua 5.1. The three rules above already come out with a string in backticks and
`for _k, _v in _exp do`, and Lua 5.1 has neither. Of our 269 Luau fixtures, 137 have an operator such as
`+=`. We would need a second printer that writes 5.1, or a Luau front end for the package. It stays the
way out if C++ is not wanted at any price.

**WebAssembly** has a good sandbox and a bad author's side. A person who writes Roblox games in
TypeScript would need a second language or a second compiler for a ten-line rule. Blood can compile *to*
WebAssembly. It has no package that runs it.

**JavaScript** would bring ESLint's way of writing rules, and Biome does it so, as a developer preview
whose documentation calls for caution [[5]]. We would have to add a printer for JavaScript, for this alone.

### What embedding Luau means

The study for `bloodmoon test` [[11]] linked Luau into a small Blood program on Linux, and it works.
What follows is from there, unless it says otherwise. That file comes with the tests' own work, so the
link is dead until it is merged.

- The program grew by 0.9 MB. Bloodmoon has 7.3 MB on Linux (7,338,312 bytes at f0aed93), so that is
  about 12 %.
- It needs a package of its own with Luau's 59 C++ files and one C++ file between Luau and Blood. Luau
  raises errors as C++ exceptions, and none may pass through a function of Blood.
- `docs/architecture.md` says that foreign code is in the program for `watch` alone, and nothing else
  may lean on it. `bloodmoon test` changes that rule, and this option would lean on it too.
- `blood build --dev` loses its fast way for a program with C++ in it. What that costs everyone who works on
  Bloodmoon is open there. It is the cost that worries us most.
- Windows is not tried. Users there may need Microsoft's C++ library. macOS is not mentioned.
- Luau has a release nearly every week (this one is 0.751). We would pin one and move it by hand.

The rules use the package of the tests. It needs one more function, to call one function of a rule many
times. If Luau slows Bloodmoon's own build too much, the tests get it as a small second program that
ships along, and rules in TypeScript would run in that one: then the tree has to go from one program to
the other, which was not measured.

### Testing

As the rule carries no examples, it has a file beside it, `lint/rules.spec.ts`, for `bloodmoon test`:
`expect(lint(rule, "code")).toEqual([...])`. Until that exists, the `valid` and `invalid` lists of option 1
work here too.

### Speed

Measured with the same tree. A node is a number that asks the host for each field, and the prototype
gives a rule only the kinds of nodes it wants:

| | 3 rules | 30 rules |
|---|---|---|
| Patterns, compared by C++ | 0.5 ms | 1.0 ms |
| Luau, the rules as Bloodmoon compiled them, with a time limit | 5.3 ms | 61 ms |
| QuickJS, the same rules written by hand, no limit | 11.6 ms | 82 ms |

Luau ran beside other work and the other two did not, so its lead is rather larger than this. Starting
it and loading the rules took 0.2 ms. A rule that wants every node costs 30 to 70 ms. Thirty rules of a
project's own would thus add about 3 % to a build. Compiling the rules' TypeScript comes on top. We did
not measure it alone. It joins the reading of the project, whose declarations are read already, and its
Luau can be kept until a rule changes.

### What it cannot express

A rule sees one file. A second kind of rule could see all of them at the end, as oxlint does for its own
rules about imports. A rule cannot read a file, ask the network or know the time, and that is wanted. It
can only ask of types what we offer. That should be little at first: `is(name)`, `parts of a union`,
`property(name)`, `shown`.

### What it costs us

Much more than option 1: the C++ file and its builds, about 40 kinds of nodes with names and fields that
we may never rename, their declarations, limits, and errors that point to TypeScript lines. The last one
`bloodmoon test` needs as well. The names of the nodes are the real price. The tree in `packages/syntax/src/` changes
when TypeScript or our needs change, and the tree of the rules may not.

### Safety

The rule comes with a repository that somebody cloned, and the editor may run the linter on opening it.
Give the engine no `os`, no `debug` and no way to load code. Limit its memory
and its steps per file. What remains is a hole in Luau itself. Its makers fix those, and we would
have to follow within days. With option 1 that worry does not exist.

## Option 3: ESLint plugins through Node

### What a rule looks like

As in ESLint, here with typescript-eslint's types:

```js
export const noPlayerKey = {
	create: (context) => ({
		"CallExpression[callee.property.name='set']"(node) {
			const [key] = node.arguments;
			if (!key) return;
			const type = context.sourceCode.parserServices.getTypeAtLocation(key);
			if (type.symbol?.name === "Player") context.report({ node, message: "…" });
		},
	}),
};

export const parentLast = {
	meta: { fixable: "code" },
	create: (context) => ({
		"NewExpression[callee.name='Instance'][arguments.length=2]"(node) {
			const [first, parent] = node.arguments;
			context.report({ node, message: "…", fix: (f) => f.removeRange([first.range[1], parent.range[1]]) });
		},
	}),
};

export const keepConnections = {
	create: (context) => ({
		"ClassBody:has(MethodDefinition[key.name='destroy']) ExpressionStatement > CallExpression[callee.property.name='Connect']"(node) {
			context.report({ node, message: "…" });
		},
	}),
};
```

(`parentLast` drops the parent here, to keep it short. A real one moves it to the next line.)

Its author tests it with ESLint's `RuleTester`. All that is known about ESLint applies.

### What it would take

- **The tree.** Plugins read ESTree. Ours has other nodes, so we would write a translation of the whole
  tree, tokens and comments, and ESLint's scopes. oxlint did it. Its team has worked on it since 2025,
  passes ESLint's own tests, and still calls it alpha [[8]].
- **The types.** This is where it fails. A typed rule calls `getTypeAtLocation` and gets TypeScript's own
  objects, with TypeScript's own methods. To hand over our types we would imitate that interface. The other
  way is to start TypeScript as well, and then our one reading of the program is worth nothing. oxlint
  names it as what it lacks: "No custom type-aware rules" [[8]], and "Lint rules that rely on TypeScript
  type-awareness" are still under "not supported yet" [[9]].
- **Speed.** Handing the tree over can be made cheap. Deno's team went from 2.9 s to 0.6 s for one file
  of 610,000 nodes by dropping JSON [[10]]. Starting Node took 0.15 s here. ESLint with the three rules
  took 7.1 s without types and 16 s with them, for the medium game (measured).
- **No Node** is what the program promises. A project with ESLint has it, so this is a weaker point than
  it seems.

### What it costs, and safety

It costs more than both others to keep: two foreign interfaces that move without us. A plugin is a
program with all the rights of the person who runs it. A cloned repository could do anything as soon as
the editor lints. That is so for ESLint today, but there people know it.

**Instead:** say in `lint.md` that ESLint can run beside us with only the plugin somebody wants, and that
rules both have should be off in one. The one thing that goes wrong today: ESLint 10.17 reports
`Definition for rule 'game/x' was not found` for a comment that disables a rule it does not know (tried). So
a file that disables one of our custom rules gets an error from ESLint. `bloodmoon-disable` is for that.

## The same for all options

- **Names.** `PART/NAME`, where `PART` is not `roblox-ts`, `bloodmoon`, `eslint` or anything we ship. A
  new built-in rule can then never take a project's name.
- **Settings.** `own` declares a rule, and it is an `error` from then on. `rules` sets its level as for
  any other. `recommended: false` leaves it on, because the project wrote it.
- **Comments.** `eslint-disable-next-line game/no-player-key` works by name, as now.
- **`--json`.** The same objects. Nothing says "custom", as the name does.
- **`--fix`.** The same rounds, and of two fixes that touch, the later waits. One thing is new: we know
  that our own fixes leave a program that parses, and cannot know it here. So before writing a file,
  read the new text. If it does not parse, leave out the fixes of custom rules in it and say which rule
  broke it.
- **Mistakes in a rule** end with status 2, before any file is looked at, and point into the settings:

  ```
  bloodmoon.json:6:14: error: game/no-player-key: "types": there is no type "Plyer"
  bloodmoon.json:12:13: error: game/parent-last: "fix" has $PARNT, which "find" does not
  ```

  A pattern that does not parse shows the parser's own message with a mark under the pattern. In option
  2, a rule that fails while it looks at a file is an error at that file with the rule's name and the
  TypeScript line, and the other rules go on.
- **Sharing.** Several games of one studio want one set. `"extends": ["@studio/lint"]`, a JSON file from
  `node_modules`, is safe with patterns. Later.

## What to build, in order

1. Patterns with types and a message. Built.
2. `inside`, `has`, `text`, `files`, and `fix`. Then `valid` and `invalid` with `--test-rules`. Built,
   but for a list of several patterns in one rule, and for `--find`.
3. The built-in rule for imports across folders.
4. Wait. Look at which rules people ask for and cannot write.
5. When step 4 gives real cases: programs, in the Luau that `bloodmoon test` has by then.

### The first step

`packages/lint/src/pattern.blood`, with `lint/pattern_tests.blood`:

- `find` for expressions and statements made of names, members, calls, `new`, strings and numbers.
  Holes, and `$$$` as the last argument.
- `types` through the hidden file.
- `message`. Settings under `lint.own`. `Active` carries a name.
- Any other kind of node in a pattern is a located error: "not supported in a pattern yet".

It is done when `game/no-player-key` works on the benchmark game, with a wrong type name reported at its
place in `bloodmoon.json`.

**Built**, in other files, as `packages/lint/src/pattern.blood` has the regular expressions of options: `packages/lint/src/shape.blood` reads a
pattern and compares it, `packages/lint/src/own_rules.blood` has the rest, and `packages/compiler/src/settings/places.blood` finds places in
`bloodmoon.json`. What was open above and is settled now:

- Own rules are not in the enum of rules, and `Active` is as it was. They have a list of their own in `Config`, sorted
  by what their patterns begin with, so that a node is only compared with those that can fit it.
- The checker says itself what is wrong with a type: `Cannot find name 'Plyer'. Did you mean 'Player'?`
- `never` does not fit a type, as `any` does not: such code never has a value.
- A pattern without type arguments finds code that has some.
- `find` cannot be a hole alone, which would be every expression. `$X;` is a statement, and can.
- The hidden file is in the program behind all others, and is checked last. Without `types` there is none.

**The second step** is in `packages/lint/src/shape_parts.blood`, which says what each kind of node is made of, `packages/lint/src/own_fixes.blood`
and `packages/lint/src/own_examples.blood`. What was settled there:

- 44 kinds of nodes can stand in a pattern. One more needs a number and a line in `packages/lint/src/shape_parts.blood`.
- Where the code has more than the pattern says, such as `export`, a type or another member of a class, the pattern fits,
  but there is no fix, as it would drop that.
- A fix is read as code when the settings are, so that a mistake in it is told before anything is looked at, and so
  that it is known where a hole needs parentheses.
- `$$$` stands once in each list, not only at its end, so comparing never goes back there.
- Where the order does not matter, as with the members of a class, a hole could take what another item needs. Each takes
  the first that leaves one for all others (`packages/lint/src/shape_some.blood`). Only items that share a hole are tried in turn.
- Examples are files of the program that are nowhere on the disk, as the types are, read and checked all at once.

### Elsewhere

Three rules that Roblox projects want could not be written, as what makes the code right stands somewhere else in the file.
`elsewhere` and `not elsewhere`, in `packages/lint/src/own_elsewhere.blood`, are for these. What was settled:

- The same hole is the same text, as in `inside` and `has`. "The same variable" would say nothing of `this.map`, which most
  of the maps in question are.
- It is always the whole file. No rule needed "only this class".
- The file is searched once for each rule, and only when a finding passed all else. The places are kept by the names
  that their holes stand for, and each finding is compared with those that have its names. Without such a rule there is
  nothing to search or keep.
- A list for each condition comes with it, as `const a = …` and `this.a = …` are two patterns. A list for `find` is another
  matter: `fix`, `types` and where the search begins hang on it.
- A map with players as keys is still no rule to copy: whether it lives longer than a call cannot be said.

## Decided

On 2026-12-24:

- Patterns with type conditions are the first version, as described above. `lint.md` will say what they
  cannot do. Programs in Luau wait for rules that patterns cannot write.
- They are built after the rules of eslint-plugin-roblox-ts and the general rules of ESLint, which many
  public projects use.
- The rules live in `bloodmoon.json`; `"own": "lint/rules.json"` may come when it gets long.
- `bloodmoon-disable` and its kin mean the same as `eslint-disable`, for all rules. ESLint does not
  complain of names in them.
- `--fix` applies a project's own rules like any other, without a question, but never writes a file that
  no longer parses.
- No ESLint plugins. ESLint can run beside, and the documentation says so.
- The first examples come from what public Roblox projects and guides warn about: players kept as keys,
  connections that nothing disconnects, and the like.

## What is uncertain

- Whether anybody wants this. The 80 public projects say no. The Roblox plugin with 62 rules says that
  at least one team does.
- The share of 23 in 62. One reader, from descriptions.
- How fast patterns are in Blood. Only the C++ prototype was measured, and its type condition compares
  names. `assignable` does more.
- Whether hidden types can be read without changing the order in which the checker makes types. Lint
  writes no Luau, so at worst the words of a message change. The compiler itself must never see that
  file.
- Luau linked into Bloodmoon itself: the time of its builds, Windows and macOS. Open, and found out with
  `bloodmoon test` [[11]].
- That `--fix` keeps the meaning is the author's promise. `parent-last` works out the parent after the
  instance exists, where the original did it before. It also gains nothing by itself: the new line stands
  before the other properties, and a person has to move it below them.

## How the figures were made

All on one machine: AMD EPYC, 8 logical processors, 23 GiB of memory, Debian 13, clang 19 with `-O2`,
Node 26.14.0. It is shared with other work, so times vary. All are medians. In brackets, the least and
the most.

**The tree.** The benchmark's medium game without Flamework (`benchmark/generator`): 594 files, 22,432
lines, 144,544 nodes. TypeScript 5.9.3 read it and worked out the types, and wrote both to one flat
table of 44 bytes a node. The prototypes read that table. It is not Bloodmoon's tree. A type is a name
there, so asking costs less than `assignable` will.

**The prototypes.** A C++ program for each engine, with the three examples as rules. Each ran 11 times
inside one process, after reading the table. For 30 rules each rule ran ten times. For patterns, the
copies look for names that do not occur. Every engine found the same 18 places, all from
`no-player-key`. The game has none of the other two, so those two rules only ever said no. We did not
judge whether the 18 are mistakes.

| | Milliseconds | Beside other work |
|---|---|---|
| Patterns, 3 rules | 0.49 (0.44 to 0.87) | no |
| Patterns, 30 rules | 1.02 (0.95 to 1.50) | no |
| Patterns, 300 rules | 6.88 (5.90 to 7.34) | no |
| Luau 0.751: open, load compiled rules, close | 0.23 (0.22 to 0.41) | yes, load 19 |
| Luau, 3 rules, 7,140 calls | 5.3 (4.7 to 7.1) | yes, load 19 |
| Luau, 30 rules, 71,400 calls | 61 (40 to 170) | yes, load 19 |
| Luau, a rule given every node, two series | 66 (45 to 104), 31 (24 to 45) | yes, load 19 to 21 |
| QuickJS-ng 0.19.0: open, load, close | 0.37 (0.29 to 0.55) | no |
| QuickJS-ng, 3 rules | 11.6 (9.9 to 12.2) | no |
| QuickJS-ng, 30 rules | 82 (70 to 113) | no |

**Whole programs**, in seconds, in the same series as the patterns: Bloodmoon at f0aed93, full build, 5
runs: 1.8 (1.6 to 2.7). ESLint 10.17.0 with typescript-eslint's parser 8.77.0 and the three rules, 3
runs each: without types 7.1 (6.9 to 10.4), with types 16.1 (12.8 to 16.8). Node with an empty program,
11 runs: 0.15 (0.06 to 0.20).

**Sizes.** The stripped prototype with the engine, less the one with patterns only, all with
`-Wl,--gc-sections`: Luau's machine and compiler 848,848 bytes, QuickJS-ng 1,040,992 bytes.

**Counts.** The projects are those of `tests/fixtures/public.json` that were on disk: 80 of 86. The three
examples were counted from the syntax alone, without types. "A class with `destroy`" also counts
`Destroy`, `cleanup`, `dispose` and `stop`. ESLint's settings were looked for in `.eslintrc*` and
`eslint.config.*`, up to four folders deep: 67 files in 62 projects.

[1]: https://eslint.org/docs/latest/rules/no-restricted-syntax
[2]: https://ast-grep.github.io/guide/rule-config/relational-rule.html
[3]: https://ast-grep.github.io/advanced/faq.html
[4]: https://docs.semgrep.dev/writing-rules/experiments/metavariable-type
[5]: https://biomejs.dev/linter/plugins/
[6]: https://github.com/howmanysmall/eslint-cease-nonsense-rules
[7]: https://github.com/luau-lang/luau/blob/0.751/SECURITY.md
[8]: https://oxc.rs/blog/2026-03-11-oxlint-js-plugins-alpha
[9]: https://oxc.rs/docs/guide/usage/linter/js-plugins
[10]: https://marvinh.dev/blog/speeding-up-javascript-ecosystem-part-11/
[11]: ./testing/machines.md
