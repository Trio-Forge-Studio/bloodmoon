# Our own types of Roblox's API

`roblox/index.d.ts` declares what Roblox's engine has: classes, enums, data types, and the names that every script finds.

| File | What | From |
|---|---|---|
| `roblox/generated/classes.d.ts` | Every class, and the maps by name: `Services`, `CreatableInstances`, `Instances`, `Objects` | written |
| `roblox/generated/plugin.d.ts` | What only a plugin may use, added to the same classes. A game does not read it | written |
| `roblox/generated/data.d.ts` | `Vector3`, `CFrame`, `TweenInfo`, … and `CheckableTypes` | written |
| `roblox/generated/enums.d.ts` | The enums | written |
| `roblox/tables.d.ts` | What the tables hold that Roblox takes and gives | by hand |
| `roblox/values.d.ts` | Signals, `new Instance`, `game`, `task`, … | by hand |
| `roblox/over.d.ts` | Types over the members of a class, such as `InstanceProperties<T>` | by hand |

## Writing them again

```sh
git clone --depth 1 https://github.com/Roblox/creator-docs REFERENCE
npm ci --prefix packages/types
node packages/types/write.mjs REFERENCE            # --check: only says whether they are old
```

The source is Roblox's own reference, under CC BY 4.0. Nothing is taken from anywhere else: what the reference leaves open is
looked up in Roblox's documentation and said by hand in `known/`. The top of `write/known.mjs` shows the forms of its lines.

The script prints every place that neither settles. There the type is on the safe side: `unknown`, `object`, or `| undefined`. Such a
place is never wrong without a word, but it is work for `known/`:

| It prints | What to do |
|---|---|
| `X: may be nil: Part` | Say in `known/results.txt` or `known/events.txt` whether it can be |
| `X: only says "Dictionary"` | Write the table in `roblox/tables.d.ts`, and name it in `known/tables.txt` |
| `X: nobody declares Y` | The same, or the enum in `known/enums.yaml` |

A line in `known/` about something that the reference no longer has stops the script.

## Rules of the types

- What Roblox gives may be `undefined`, unless the reference or `known/` says otherwise. A property that a program may empty is too.
- What a program gives may be left out when the reference has a default for it.
- What needs more than a game's rights is left out, but for plugins.
- An operator is a method: `add`, `sub`, `mul`, `div`, `idiv`.
- `_nominal_NAME` keeps two classes with the same members apart. No program names it.

## Forms of the lines

The compiler reads the enums as text, and reads the rest fastest when it is plain. So the script writes these forms only, each on one
line, sorted by name, with a comment of one line before it. What fits none of them goes into a file by hand.

| In classes and data types | Lines |
|---|---|
| `/** … */` | 6,000 |
| `interface X extends Y {`, `interface X {`, and 23 with a type parameter | 790 |
| `readonly _nominal_X: unique symbol;` | 690 |
| `X: T;` | 3,120 |
| `readonly X: T;` | 560 |
| `X(a: T, b?: T): T;` | 1,780 |
| `X<T extends Y>(a: T): T;` | 33 |
| `readonly X: RBXScriptSignal<(a: T) => void>;` | 400 |
| `X: (a: T) => T;` | 12 |
| `new (a: T): X;`, `readonly X: (a: T) => X;` | 110 |
| `declare const X: XConstructor;` | 39 |
| `type BrickColorName = "White" \| …;` | 1 |
