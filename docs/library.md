# The library: design

Status: being built. `bloodmoon/maths`, `bloodmoon/maths/random`, three kinds of splines, `is`, the number types, `toBuffer`, `bloodmoon/networking`,
`bloodmoon/serialization` and `match` work; what is marked "Next" does not yet. The names and paths, and what is said under [Only what is used](#only-what-is-used), are decided; the rest can still
change.

**Held back:** `toBuffer`, `fromBuffer`, `isBufferOf`, `bloodmoon/networking` and `bloodmoon/serialization` are on `main` and in no release before a real save has been
through a DataStore, as their bytes cannot change afterwards. `// held:` marks them in the declarations, and `release/npm/pack.mjs` leaves out what is marked.

The library comes in the package `bloodmoon`, with the compiler and always of its version. What is useful everywhere comes
straight from `bloodmoon`, and each larger subject has a path. A game holds only the functions it uses. It needs our compiler: stock roblox-ts refuses these imports.

```ts
import { is, match } from "bloodmoon";
import { stream } from "bloodmoon/maths/random";
import { catmullRom } from "bloodmoon/maths/spline/catmull-rom";
import { toServer } from "bloodmoon/networking";
```

## Names and paths

We tried such paths on a small project:

| With | Result |
|---|---|
| TypeScript 5.9.3 | Finds them. The setting roblox-ts requires, `"moduleResolution": "Node"`, ignores `exports`, so each path is a real file of the package |
| VS Code, by asking its TypeScript server | Offers the import while you type. While nothing imports `bloodmoon` yet, only if the package is in `dependencies` rather than `devDependencies` |
| Rojo 7.8.1 | Builds the place, both for `bloodmoon` itself and for the paths under it, with no change to the project file. Its script found both when run in Lune |

The Luau goes to `include/bloodmoon/`, beside roblox-ts's `RuntimeLib`. 100 of 110 public games already have
`include` in their Rojo project.

**Where a new thing goes:**

- **Straight from `bloodmoon`** when code of any subject may need it, and its name alone says what it does. It costs nothing to
  have it there, as only what is used gets into the game.
- **Under a path** when it belongs to a subject that somebody goes looking for, and that has several functions which belong together:
  `bloodmoon/maths/…`, `bloodmoon/networking`.
- There is no `bloodmoon/std` or `utils`. So there is one place to look.
- A name in the root must be free: one that roblox-ts accepts, and that public projects do not give to functions of their own.

Still open: a project built as a package has no `include`, so its library code needs another place. Until then such an import is an error there.

**In a project that is compiled with roblox-ts,** the import is an error that we cannot word ourselves:

| The package `bloodmoon` | What roblox-ts says |
|---|---|
| Installed | `Cannot import a module without a scope! roblox-ts does not support importing regular npm packages.` |
| Not installed | `error TS2307: Cannot find module 'bloodmoon/maths/random' or its corresponding type declarations.` Bloodmoon says the same |

## The map

We searched 151 public projects for what they write themselves. These are text searches, so approximate.

| Path | What is in it | What we found |
|---|---|---|
| `bloodmoon/maths/random` | Streams that replay, picks, weights, shuffles, distributions, noise | 58 projects draw random numbers; 22 write `list[random index]` by hand |
| `bloodmoon/maths/spline/<kind>` | One path for each kind of curve: `catmull-rom`, `bezier`, `rounded` | 7 projects: few |
| `bloodmoon/maths` | `roundTo`, `moveTowards`, and `damp`, a smoothing that does not depend on the frame rate | 27 round by hand, 14 write the smoothing |
| `bloodmoon/networking` | Messages, limits | 80 use remotes |
| `bloodmoon/serialization` | `serializer<T>()`: the parts that `toBuffer` is made of, for several values in one buffer | |

And straight from `bloodmoon`:

| Name | What it does | What we found |
|---|---|---|
| `is<Save>(value)` | Says whether a value has a type, and narrows it | 91 check types by hand or with `t` |
| `match(value, cases)` | Gives one value for each case, and wants every case | 38 compare a tag with `===` |
| `toBuffer<Save>(value)` | Packs a value into a `buffer` | 26 pack data |
| `fromBuffer<Save>(data)` | Reads it back, or gives an error | |
| `isBufferOf<SaveV1>(data)` | Says whether data was packed as that type | |
| `u8`, `u16`, `u32`, `i8`, `i16`, `i32`, `f32` | Types: numbers that take fewer bytes when packed | |
| `Between<u8, 0, 100>`, `Max<Array<T>, 20>`, `AnyNumber` | Types: limits that `is`, `fromBuffer` and networking check | |

**Are these names free?** In the 151 projects:

- `is`, `toBuffer`, `fromBuffer` and the limits: nobody has a function, variable or type of these names. One project imports number types such as `u8`, from a serializer.
- `match`: 8 have a local variable of that name, mostly for a text search, which does no harm. 2 import a `match` from a pattern package, and
  would keep that one or rename one of the two.
- **Not `pack` and `unpack`:** roblox-ts refuses any variable or import named `unpack`, because its own Luau needs that name. `toBuffer` and
  `fromBuffer` also say what comes out.

Later perhaps `compactNumber` (`1.2K`) and `clockTime` (`03:25`), which 20 projects write themselves. Not `formatNumber` and `formatTime`, which
are the names projects give to their own.

`math.lerp` and `math.map` are in Luau already, so we add neither, though about 40 projects still write a lerp out.

Left out, because good packages exist and are widely used: signals, cleaning up, springs, interfaces and their state, saved
data, entity systems.

## `bloodmoon/maths`

```ts
import { damp, moveTowards, roundTo } from "bloodmoon/maths";

label.Text = `${roundTo(speed, 0.1)} studs/s`;              // 12.3, never 12.299999999999999
height = moveTowards(height, open ? 8 : 0, 12 * dt);        // a door, 12 studs each second, which stops at its end
camera.CFrame = damp(camera.CFrame, goal, 0.1, dt);         // half of the way each tenth of a second
```
```lua
height = maths.moveTowards(height, if open then 8 else 0, 12 * dt)
camera.CFrame = maths.dampCFrame(camera.CFrame, goal, 0.1, dt)
```

- **`roundTo(value, step)`** counts in decimals, as the author does: `roundTo(1.005, 0.01)` is 1.01, though the number 1.005 is a little less than
  that. A half goes away from zero, as with `math.round`. A step of 0 changes nothing, as for a grid that is switched off. It never gives `-0`.
- **`moveTowards(from, to, most)`** never goes past its goal, and gives the goal itself at the end. It takes numbers, `Vector3` and `Vector2`.
- **`damp(from, to, halfLife, dt)`** asks for the time in which half of the way is covered, in seconds. That can be said and measured, unlike the
  factor of `1 - math.exp(-factor * dt)`; from there, `halfLife` is `0.69 / factor`. While the goal stands still, the frame rate makes no
  difference: 15 or 1,000 frames a second end in the same place. While it moves, they differ a little, as fewer frames see fewer of its places. It takes numbers, `Vector3`, `Vector2` and `CFrame`.
- **Each type has a Luau function of its own,** and the compiler takes the right one. So nobody pays at run time for the question, and a game
  that only moves numbers holds only that function. The price: `moveTowards` and `damp` can only be called, not given to another function.
- Not `UDim2`: its offsets are whole pixels, so a slow end of the way would stop too early.

## `bloodmoon/maths/random`

Every draw comes from a stream. The same seed and names give the same draws, on every machine and after every update of
Roblox.

```ts
import { pity, restore, stream } from "bloodmoon/maths/random";

const loot = stream(worldSeed, "loot");
const trees = stream(worldSeed, "trees", x, z);        // one for each square of a map
const effects = stream();                              // without a seed: other draws each time

loot.integer(1, 6);
loot.number();                                         // from 0 up to 1, or number(0.8, 1.2)
loot.chance(0.25);
loot.pick(names);                                      // undefined when the list is empty
loot.sample(names, 3);                                 // three different ones
loot.shuffle(deck);
const prize = loot.weighted({ common: 70, rare: 25, legendary: 5 });
const enemy = loot.weighted(enemies, e => e.weight);
const pieces = loot.bag(["I", "O", "T", "S", "Z"]);
pieces.draw();                                         // each once, in a new order, then again
trees.normal(12, 2);                                   // a height around 12
trees.inDisk(50);                                      // also onSphere() and inCone(direction, angle)

const state = loot.save();                             // four numbers, which a DataStore can keep
const again = restore(state);                          // goes on where it stopped
```

Weights written in place cost no table. The compiler writes them out:

```lua
local _drawn = random.integer(loot, 1, 100)
local prize = if _drawn <= 70 then "common" elseif _drawn <= 95 then "rare" else "legendary"
```

A weight can be any expression, `{ common: 70, rare: 25 * luck }`. Then the sums are made while the game runs, by `random.choose(loot, 70, 25 * luck)`,
which gives the place of the weight that was drawn. The draw is the same one: moving a number into a constant changes no loot.
A table of weights from a variable is an error, since a table has no order.

### Bad luck protection

```ts
const legendary = pity({ chance: 0.01, sureOn: 100 });
legendary.odds;                                        // 0.0158
const won = legendary.roll(loot, data.misses);
data.misses = won ? 0 : data.misses + 1;
```

A chance of 1 % with a sure hit on the 100th try is really 1.58 %, and 5 % with a sure hit on the 20th is 7.8 %. Roblox
wants the real odds shown for random items that are paid for, so `odds` gives them.

### Noise

```ts
const hills = trees.noise({ size: 80, octaves: 4 });
const height = 20 * hills.at(x, z);                    // at(x, y, z) for three dimensions
```

`noise` builds on Roblox's `math.noise`, which has no seed, and takes its offsets from the stream. `size` is about how far it is from one
hill to the next, and `octaves` adds finer layers. The heights stay the same for as long as `math.noise` does, which only Roblox can
promise. Our own noise with a seed was 1.5 to 15 times slower, so it waits. `math.noise` repeats every 256 units, and all
seeds look at the same field in different places.

### The same on every machine

| What is drawn | How far it is the same |
|---|---|
| `integer`, `number`, `chance`, `pick`, `sample`, `shuffle`, `weighted`, `bag`, a try of `pity`, `save` | To the last digit, everywhere |
| `normal` | To the last digit too. It uses only `+ - * /` and `math.sqrt`, whose last digit is fixed (IEEE 754), and a logarithm of our own |
| `inDisk`, `onSphere`, `inCone` | The same way, and then rounded to the single precision of `Vector2` and `Vector3` |
| `noise` | As long as Roblox's `math.noise` gives the same |
| `odds` of `pity` | It is only to be shown: its last digit can differ, as it uses `^` |

Weights that your own code works out with `math.log`, `math.sin` or `^` can differ in their last digit too, and in a very rare case the draw with them.

### Why not Roblox's own

| | `Random`, `math.random` | Ours |
|---|---|---|
| Save where a stream stands | No | Yes |
| Several streams from one seed | You choose the seeds | By name |
| Neighbouring seeds | With `math.randomseed`, the first dice of seeds `n` and `n + 3` are related | No relation found |
| Large ranges | `math.random(3 * 2^29) % 3` gives 25, 37.5 and 37.5 % | Even |
| The same draws after an update | Not promised | Kept: a better method gets a new name |
| Speed of one number | 1 | 0.9 in native code, 4.9 otherwise |

The `math.random` figures come from Luau in Lune 0.11.2. In Roblox itself we measured nothing yet, `Random` included.

- **The generator is sfc32,** which is public domain. What our Luau code makes of it is tested below. Seed and names are mixed well before the
  first draw: two other good generators, given neighbouring numbers without that, failed the same tests at 16 MB.
- **What that speed means:** without native code, one number took 0.3 microseconds here, and shuffling 52 cards 24.
- **A table walked with `pairs` has no fixed order,** so `weighted` takes a list or weights written in place, never a table made
  at run time.
- **No draw uses `math.log`, `math.sin` or `math.cos`,** whose last digit can differ between machines. The logarithm of our own makes `normal`
  27 % slower.

### How far the draws are tested

PractRand 0.96 looks for patterns in a row of numbers, after 16 MB and then each time the row is twice as long. No test failed. A row of numbers without
any fault gets a mark now and then too: PractRand calls it "unusual", then "mildly suspicious", "suspicious" and so on, up to "FAIL". Each mark here
was gone at a greater length, where a real fault would grow.

| What was drawn | Length | Marked on the way |
|---|---|---|
| One stream | 16 GB | Nothing |
| One stream, saved and restored after every 1000 numbers | 4 GB | Nothing |
| 256 streams of the seeds 1 to 256, one number of each in turn | 4 GB | `BCFN(2+1,13-1U)`: "mildly suspicious" at 512 MB (p = 1 - 5.9e-5), "unusual" at 1 GB (p = 1 - 2.9e-4) |
| The same with the seeds 1001 to 1256, to see whether that comes again | 4 GB | Nothing |
| Two streams with one seed and two names, in turn | 4 GB | One test "unusual" at 1 GB (p = 3.8e-3) |
| The first number of the seeds 1, 2, 3, … with a name | 1 GB | One test "unusual" at 16 MB (p = 1 - 9.9e-4) |
| The first four numbers of each of these | 2 GB | Nothing |
| The first number of the seeds 1, 2, 3, … without a name | 512 MB | Nothing |
| The first number of seeds that are 1/1024 apart, as times can be | 512 MB | One test "unusual" at 256 MB (p = 1 - 3.5e-4) |
| The first number of seeds that are similar strings | 512 MB | Nothing |
| The first number of the names `chest1`, `chest2`, … | 512 MB | Nothing |
| The first number of `stream(1, "trees", x, z)`, square by square | 512 MB | Nothing |
| `integer(0, 4294967295)` | 2 GB | One test "unusual" at 128 MB (p = 1 - 1.0e-3) |
| `integer(0, 255)`, four to a word | 2 GB | Nothing |
| The last 32 bits of `number()` | 2 GB | One test "unusual" at 32 MB (p = 6.7e-4) |

Each kind of draw was also compared with what it should give, such as the share of each weight and the shape of `normal`: 67 comparisons with 8 seeds,
2 million draws in most of them. Their p are spread evenly from 0 to 1, as chance has it. All of this ran in Lune, not in Roblox itself.

### What a client must not guess

None of this is made for secrets. From enough draws, somebody can work out the next ones, and a small seed can be found by
trying them all.

- Draw what matters on the server, and never send its seed or its state.
- Give what players can see another seed, not only another name.

Later, if asked for: a secure stream, at about four times the cost, and more distributions.

## `bloodmoon/maths/spline`

A curve is made once from its points. After that, everything is said in studs along it, so speed is constant in the bends too.

```ts
import { catmullRom } from "bloodmoon/maths/spline/catmull-rom";

// a cart on a track
const track = catmullRom([a, b, c, d]);
RunService.Heartbeat.Connect(dt => {
	travelled += 30 * dt;
	cart.CFrame = track.cframeAt(travelled);
});

// a closed race track, with cars that lean into the bends
const circuit = catmullRom(corners, { closed: true });
const bank = circuit.bank({ speed: 100, most: math.rad(30), over: 20 });
car.CFrame = circuit.cframeAt(travelled, bank.at(travelled));
const lap = circuit.nearestAround(car.Position, travelled) / circuit.length;

// a rope whose points move every frame
rope.move(knots);
parts.forEach((part, i) => (part.Position = rope.positionAt(i * gap)));
```
```lua
cart.CFrame = spline.cframeAt(track, travelled)
```

| Path | Goes through its points | For | When |
|---|---|---|---|
| `…/spline/catmull-rom` | Yes | Tracks, patrols, cameras | First |
| `…/spline/bezier` | The ends of each piece, with handles between | Paths drawn by hand, throws | First |
| `…/spline/rounded` | No, it rounds the corners | Roads, tower defence | First |
| `…/spline/hermite` | Yes, with a speed at each | One move from here to there | Next |
| `…/spline/b-spline` | No, it passes near | Very smooth cameras | Next |

Inside, all of them are the same kind of piece. So a new kind is only a few lines, and all have the same functions. The kinds share one Luau
file, `spline`, which holds only the kinds that a game uses:

```ts
const drawn = bezier([start, handle, handle, end]);                // 3 more for each further piece
const block = bezier(sixPoints, { closed: true });                 // the last end is left out, as it is the start
const road = rounded(corners, { radius: 15 });
```

| Function | What it gives |
|---|---|
| `length`, `positionAt(studs)`, `directionAt(studs)` | |
| `cframeAt(studs, roll?)` | Looks ahead and stays level, as `CFrame.lookAt` does |
| `carriedCFrameAt(studs, roll?)` | Turns with the curve, for loops and vertical stretches, where a level one jumps by up to half a turn |
| `nearest(point)` | The nearest place on the curve, in studs |
| `nearestAround(point, studs)` | The same, but only within 20 studs along the curve from a known place. For laps: where a track crosses itself, `nearest` jumped to the other branch in 10 of 317 frames, this one never. In very sharp hairpins it was off in 8 frames of 214, and came back by itself |
| `bank({ speed, most, over, gravity? })` | How far to lean at each place, with `at(studs)`. It stays as it is when the curve moves |
| `move(points)` | New points in the same curve, as many as there are |

`roll`, and what `bank` gives, is in radians and leans to the left when above 0, as `CFrame.Angles(0, 0, roll)` does.

Past its end an open curve stops, and a closed one goes round. Too few points, or a point that is not a number, is an error at
the start that names it: `catmullRom: points[1] is not a place: nan, 0, 4`. Points that repeat the one before are left out, and points that are all
in one place give a curve of no length, so a rope may hang still.

**How exact:** against a slow and very fine sum, the place was wrong by less than 0.00001 studs on ordinary tracks, and by at most
0.04 on tracks with hairpins. `nearest` was right for all 600 points we tried on each of three curves, within 0.01 studs.
On hairpins the lean of `carriedCFrameAt` can be up to 14 degrees off inside a turn, and is right again after it; the direction was at most 0.3
degrees off there. On ordinary tracks and in a loop the lean was less than 0.1 degrees off.

**What it costs,** in Lune with Luau's own `vector`, which is what a `Vector3` is in Roblox. A script in Roblox is interpreted, unless it asks for native
code. Making the `CFrame` and setting it on a part come on top, and we could not measure them:

| Each frame | Microseconds | Of a frame at 60 a second | In native code |
|---|---|---|---|
| 1 follower | 1.3 | 0.008 % | 0.35 |
| 100 followers | 130 | 0.8 % | 35 |
| 1,000 followers | 1,300 | 8 % | 354 |
| One `nearest` on 64 pieces | 10 | 0.06 % | 6 |
| A rope of 16 moving points, with its lengths and 60 places with their direction | 130 | 0.8 % | 30 |

## `bloodmoon/networking`

A message is a type. Both sides import it from a shared file.

```ts
// shared/net.ts
import type { u16, u8 } from "bloodmoon";
import { toClient, toServer } from "bloodmoon/networking";

export const shoot = toServer<{ target: u16; aim: Vector3 }>({ perSecond: 20 });
export const enemies = toClient<Array<{ id: u16; position: Vector3; health: u8 }>>({ unreliable: true });
```
```ts
// client
shoot.send({ target: npc.id, aim });
enemies.on(list => list.forEach(draw));

// server
shoot.on((player, { target, aim }) => …);
enemies.sendAll(list);     // also send(player, list), send([one, two], list) and sendExcept(player, list)
onRefused((player, reason, message) => …);
```

`on` returns a function that stops listening. A message without a value is `toServer()`, and `ready.send()` sends it.

**Where a message is made:** in a `const` at the top of a file, by itself or in an object written there, as in
`export const net = { shoot: toServer<Shot>(), … }`. In a function, a loop, a condition or a `let` it is an error: the two sides
could not know that they mean the same one.

The compiler writes how each message is packed, and how it is read and checked. This is all of `shoot`:

```lua
local function writeShoot(out, at, shoot, level)
	local aim, target = shoot.aim, shoot.target
	local aimX, aimY, aimZ = aim.X, aim.Y, aim.Z
	if (aimX + aimY + aimZ) * 0 ~= 0 then
		error(`aim: {aim} is not finite`, level)
	end
	if target % 1 ~= 0 or target < 0 or target > 65535 then
		error(`target: {target} does not fit in u16`, level)
	end
	buffer.writef32(out, at, aimX)
	buffer.writef32(out, at + 4, aimY)
	buffer.writef32(out, at + 8, aimZ)
	buffer.writeu16(out, at + 12, target)
	return at + 14
end
local function readShoot(data, at)
	local len = buffer.len(data)
	if at + 14 > len then
		return nil, "too short"
	end
	local aimX, aimY, aimZ = buffer.readf32(data, at), buffer.readf32(data, at + 4), buffer.readf32(data, at + 8)
	if (aimX + aimY + aimZ) * 0 ~= 0 then
		return nil, "aim: not finite"
	end
	local target = buffer.readu16(data, at + 12)
	return at + 14, {
		aim = Vector3.new(aimX, aimY, aimZ),
		target = target,
	}
end
local shoot = networking.toServer("shared/net.shoot", 14, writeShoot, readShoot, {
	perSecond = 20,
})
```

The calls stay calls: `shoot.send(value)` is `networking.send(shoot, value)`. What puts the messages of a frame together is in the library's file,
and of that a game gets only the functions it uses.

### What it does

- **One call for each frame.** All messages of a frame travel in one buffer, in the order they were sent. Roblox
  limits how often a client may call, so ten calls for ten messages would soon be too many. The server makes one call for everybody, or one
  for each player in a frame where they do not all get the same.
- **Nothing is lost at the start.** Messages wait until somebody listens, at most 1,000 from each player, and a client keeps its own until it
  has found the server's remote. Unreliable messages do not wait.
- **Listeners run apart:** one that fails or yields does not stop the others.
- **The size is in the type.** `number` takes 8 bytes, `u8` one, `u16` two, `f32` four. To TypeScript they are all
  ordinary numbers. `Between<u8, 0, 100>` also checks the range.
- **A value that does not fit is an error where it is sent,** and nothing of that message goes out.
- **Unreliable messages** are kept under the 1,000 bytes above which Roblox drops them: a call has 980 bytes of ours at most, and an instance counts
  as 10. What a frame has beyond that goes in further calls. One that cannot fit is an error. We could not measure what Roblox adds.
- **Instances** go beside the buffer, as Roblox requires, and their class is checked. One that is missing drops only its own message, as an
  honest server can name a part that a player has not loaded.
- **Something that cannot be sent,** such as a function, is a compile error.

### Against a cheater

| What arrives | What happens |
|---|---|
| Not a buffer, cut short, unknown message or unknown choice | Dropped |
| `NaN` or infinity, also inside a `Vector3` | Dropped, unless the type is `AnyNumber` |
| A list that claims more entries than there are bytes | Dropped before a table is made for it |
| A text or list longer than 1,000, or than `Max<Array<T>, 20>` says | Dropped |
| Something beside the buffer that is no instance, or one of another class | That message is dropped |
| More than `perSecond` | What is too many is dropped. Each player is counted alone |

One bad message drops all that came in the same call. The last two rows are not bad in that sense: an honest player can cause them, so the rest
of the call is kept. Nobody is kicked: `onRefused((player, reason, message) => …)` tells the game, and the game decides.

`perSecond: 20` lets 20 come at once, and 20 more in each second after that. So a player whose connection hangs for a second loses nothing.
A message without `perSecond` has no limit.

No library can check the rules of the game. `{ damage: 255 }` is a good `u8`, so let the client say where it aimed,
and work out the damage on the server.

### Compared with others

Bytes of content, and calls of a remote in brackets. We ran each library in Lune 0.11.2 with stand-ins for Roblox, not in Roblox
itself. Ours is what the compiler writes.

| Message | RemoteEvent, Flamework 1.3.2 | Tether 1.4.21 | ByteNet 0.4.3 | Zap 0.6.29, Blink 0.18.9 | Ours |
|---|---|---|---|---|---|
| `shoot` | tables (1) | 15 (1) | 15 (1) | 15 (1) | 15 (1) |
| `item`, one of three | tables (1) | 2 (1) | 6 (1) | 2 (1) | 2 (1) |
| 20 `enemies` to everyone | tables (1) | 305 (1) | 303 (1) | 303 (1 for each player) | 302 (1) |
| An 8-letter name with the note "hey" | tables (1) | 21 (1) | 17 (1) | 17 (1) | 15 (1) |
| Ten `shoot` in one frame | tables (10) | 150 (1) | 150 (1) | 150 (1) | 150 (1) |

- **Ours is hardly smaller than the best of them.** A length below 255 takes us one byte, and them two; the rest is the same. What we add is that
  a message is a plain TypeScript type. Zap and Blink have a language of their own for messages, and a generator to run.
- **Flamework** sends whole tables, one call for each message.
- **Tether** is the closest in how it reads. It sends one or two buffers for each message, with some text beside them.
- We could not measure what Roblox itself adds or compresses, nor the speed in Roblox.

### Different versions of client and server

A client gets its code from the server it joins, so both normally have the same messages. They can differ in Studio, when only a part
was synced. The name of the remote therefore holds a short code made from all messages: if it differs, the client
says so in the output after five seconds, and never reads one message as another. The same source always gives the same code.

**How both sides agree.** The end of each build writes the names of all messages into `include/bloodmoon/networking`, sorted, with the code. A name
is the file and the constant, such as `shared/net.shoot`, and the number of a message is its place in that list. So nothing depends on which file a
side loads first, or on whether it loads all of them. A message whose file is not loaded yet waits up to ten seconds, and all behind it with it.

The server makes the remote, a `RemoteEvent` in `ReplicatedStorage` with an `UnreliableRemoteEvent` inside, when it loads its first message.
While the game does not run, as in a story, none is made and nothing is sent.

**Not supported: messages in a script of an `Actor`.** Such a script has a library of its own, beside the one of the game. On the server that is an
error. On a client the library cannot tell, and both would get every message.

## `is`, `toBuffer`, `fromBuffer` and `isBufferOf`

They check and pack from a type. Networking uses the same packing and the same checks underneath; there is no second one.

```ts
import { fromBuffer, is, toBuffer, type u16, type u8 } from "bloodmoon";

interface Save { coins: u16; level: u8; items: Array<string> }

const data: unknown = HttpService.JSONDecode(answer);
if (is<Save>(data)) print(data.coins);           // data is a Save here

const packed = toBuffer<Save>(save);
const again = fromBuffer<Save>(packed);          // a Save, or an error
```

`fromBuffer` gives a `Save` or an error, never `undefined`. A game that got `undefined` would take the player for a new one, and
write an empty save over the old one. The error stands at the line of the call and says what is wrong:

| `data` | The error |
|---|---|
| `undefined` | `fromBuffer: there is no data` |
| Something else than a buffer | `fromBuffer: this is a string, not a buffer` |
| Packed as another type | `fromBuffer: this was packed as another type (0x1CAB752EEF03, not 0xFFBDB260B12F)` |
| Packed by a later version, in another format | `fromBuffer: format 7, which this version of Bloodmoon does not know` |
| Cut, changed, or outside a limit | `fromBuffer: too short`, `fromBuffer: coins: outside its limits` |
| Longer than its type | `fromBuffer: there are more bytes than the type has` |

A type that may itself be `undefined` is an error of the compiler. Pack the value only when it is there.

**The type is always written in the call,** `toBuffer<Save>(save)`. TypeScript often knows more of a value than its type says: after
`const next = { ...save, coins: save.coins + 1 }` the coins are any `number`, and `fromBuffer<Save>` would not take what comes out.

**Only what the type has is packed.** Fields that the value has beside those are left out without a word, as TypeScript lets them through.

**`toBuffer` believes TypeScript.** For data from elsewhere ask `is<Save>(data)` first, and do not write `data as Save`. A number out of
its limits or a `boolean` that is missing is an error with its field, but not everything that is wrong is found: an item of another enum is not.
A table has `1` and `"1"` as two keys, while TypeScript takes `{ 1: true }` for a `{ "1"?: boolean }`. Packing that is an error too.
We have not tried keeping such a buffer in a DataStore yet.

### When the type changes

A save lives longer than its type. So `toBuffer` writes a short code of the type in front, and `isBufferOf<SaveV1>(data)` says whether
`data` was packed as a `SaveV1`. It looks at that code and the format alone and is never an error; `fromBuffer` checks the rest.

```ts
import { fromBuffer, isBufferOf, type u16 } from "bloodmoon";

interface SaveV1 { coins: u16 }
interface Save { coins: u16; gems: u16 }

function load(data: unknown): Save {
	if (data === undefined) return { coins: 0, gems: 0 };                           // a new player
	if (isBufferOf<SaveV1>(data)) return { ...fromBuffer<SaveV1>(data), gems: 0 };  // from before gems
	return fromBuffer<Save>(data);                                                  // an error for anything else
}
```

| Makes another type | Does not |
|---|---|
| A field more or less, or with another name | Fields in another order |
| Another type of a field, such as `u16` for `u8` | Another name of the type itself |
| One more literal: `"sword" \| "bow" \| "axe"` | Another `Between` or `Max`, or `AnyNumber` for `number` |
| Two members of a union with a tag instead of one with `kind: "b" \| "c"` | Fewer or more items of a Roblox enum |
| A key `"1"` instead of `1` | Two members of an `enum` that change places |

- **Before you change a type that players have saves of,** keep the old one under another name, and add its line to `load`. Both stay
  as long as there may be such saves. Each further version is one more line.
- **Do not keep the old type when only something of the right column changed.** Both types have the same code then, so `isBufferOf<SaveV1>` is true for
  new saves too, and the old line of `load` runs each time. With a limit that went up it refuses good saves. With two members of an `enum` that changed
  places it turns the value around at every load. Change the type alone, or give the field another name when old values need work.
- **Copy the types inside it too.** When `SaveV1` has `items: Array<Item>` and `Item` gets a new field, `SaveV1` has changed as well, and no old
  save is one any more. So keep an `ItemV1` beside it.
- **A limit made smaller** refuses the saves that have a value outside it, with an error. The code does not see that, so look at your limits before.
  The same goes for `number` where `AnyNumber` was, and for an item of a Roblox enum that you take out of a union.
- **The members of a TypeScript `enum`** are saved as their numbers. When `Common` and `Rare` of an enum without written numbers change places, so do they in
  every old save.
- **A field that means something else now** needs another name, as the code sees only its type.
- **A list that keeps growing,** such as the items of a shop, is better a `string` in a save than a union of literals.
- **While an update rolls out,** an old server may get a save from a new one. That is the same error, and the save stays as it is.

**A player whose save could not be loaded must not be saved when they leave.** So keep the saves that were loaded, and write only those:

```ts
const saves = new Map<Player, Save>();

Players.PlayerAdded.Connect(player => {
	const [data] = store.GetAsync(`${player.UserId}`);
	saves.set(player, load(data));  // after an error, the player is not in the map
});
Players.PlayerRemoving.Connect(player => {
	const save = saves.get(player);
	if (save) store.SetAsync(`${player.UserId}`, toBuffer<Save>(save));
	saves.delete(player);
});
```

### The format of a buffer

First one byte for the version of this format, `1`. Then six bytes for the code of the type, then the value, and nothing after it.
All numbers are little-endian, as Luau's `buffer` writes them. The `Save` from above, with 500 coins, level 3 and one `"bow"`:

| `01` | `03 EF 2E 75 AB 1C` | `F4 01` | `03` | `01` | `03 62 6F 77` |
|---|---|---|---|---|---|
| The format | The code, 0x1CAB752EEF03 | `coins` | `level` | One item | Its length, and `bow` |

| Type | Bytes | |
|---|---|---|
| `u8` `i8`, `u16` `i16`, `u32` `i32`, `f32`, `number` | 1, 2, 4, 4, 8 | `Between` changes what is allowed, not the bytes |
| A count, for all that has a length | 1, or 5 from 255 on | The byte 255 says that the count follows as a `u32` |
| `string`, `buffer` | the count and the bytes | |
| `Array`, `ReadonlyArray`, `Set` | the count and the entries | An entry with nothing to write, such as a `"sword"` that can be nothing else, takes one byte |
| `Map`, `Record<string, T>` | the count, then each key and its value | In no fixed order, so equal maps may give different buffers |
| One of several literals, such as `"sword" \| "bow"` | 1, or 2 for more than 255 | Its place in the sorted list, from 1. See "The order of literals" |
| A literal alone | 0 | |
| `boolean` | a bit, or 1 with no object around it | See below |
| A union of objects with a tag, or of `string \| number` | 1, or 2 for more than 255, then the member | Its place among the tags in order, or among the names that `typeof` gives, from 1 |
| `Vector3`, `Vector2`, `Color3` | 12, 8, 12 | As `f32`, which is what Roblox holds: they come back exactly |
| `UDim`, `UDim2`, `NumberRange` | 8, 16, 8 | A scale as `f32`, an offset as `i32`; a `UDim2` has `X.Scale`, `X.Offset`, `Y.Scale`, `Y.Offset` |
| `CFrame` | 24 | Six `f32`: X, Y and Z of the position, exactly, then those of the rotation as an axis, as long as the angle in radians, right to about a hundred thousandth of a degree. Its size is always 1: one that is larger, or mirrored, comes back as an ordinary turn |
| An item of an enum | 2, or 4 where Roblox has values above 65,535 | Its `Value` |
| An object or a tuple | see below | |

**An object** has three parts. First the bits, eight to a byte: one for each `boolean`, and one for each field that may be `undefined`, which says whether
it is there. Then all fields whose size is fixed. Last the others: strings, lists, and what the bits say is there. In each part the fields
stand by name, so moving a line in an interface changes nothing, and those of a tuple by place, 2 before 10. An object inside, when it is always there, gives
its fields to the object around it, at the place of its own name. One that may be missing has bits of its own, in the third part. So a reader looks once whether the bytes are there, and then reads all that is fixed.
A `boolean` with no object around it takes a byte. A field that can only be `undefined` takes nothing, not even a bit.
The first bit is the lowest of its byte, and what is left of the last byte is 0. A `boolean` that may be `undefined` has two: whether it is there, then what
it is. An entry of a list or a set with
nothing to write is a byte 0, and so is a key of a map together with its value when neither has anything.

**The order of literals** is that of their texts by bytes, a string with its quotes, as they stand in the text of the type below: `'B'`, `'a b'`, `'a'`, and for
numbers `-1`, `1`, `10`, `2`. The fields go by name in the same way, without the quotes.

**The code** is FNV-1a, 64 bits with the highest 16 folded into the lowest, so 48, over the bytes of a text of the type in UTF-8: `{coins:u16;items:[string];level:u8}`. It says nothing of the format, so a type keeps
its code when the format changes. In it stand:

| Text | Type |
|---|---|
| `u8` to `i32`, `f32`, and `f64` for `number` and `AnyNumber` | Numbers |
| `string`, `boolean`, `buffer`, `undefined`, `Vector3` and the others of Roblox, `Enum.Material` | The same |
| `'a'\|'b'\|3\|true` | Literals, numbers as JavaScript writes them. `\` and `'` in a string have a `\` before them. One item of an enum is not a literal but its enum |
| `[T]`, `set<T>`, `map<K;V>`, `(T;U)` | A list, a set, a map or a record, a tuple with its entries in their order |
| `{a:T;b?:U}`, `T?` | An object with its fields by name, and what may be `undefined`. One that can only be `undefined` is `b?:undefined`. A key that is not made of `A` to `Z`, `a` to `z`, `0` to `9` and `_`, or starts with a digit, stands in quotes. The key `1` has none, and the key `"1"` has them |
| `by 'kind'<'a'\|'b'={…};'box'={…}>` | Objects with a tag, in the order of the first value of each. One whose tag has a single value leaves the tag out; the others have it among their fields. Of several fields that could be the tag, it is the first by name. A field can be the tag when it has only literals in each object, and none of them twice; a `boolean` is `false` and `true` |
| `either<T;U>` | Another union, in the order of what `typeof` calls its members |
| `#0=T`, `@0` | A type that holds itself, the first time and each time after that, also in another field. Numbered in the order they come. Each list, map, set or union on the way round is one too: `#0={files:#1=[@0];name:string}` |

Two types that are the same all through are one here, whatever they are called, also when one is the other written out once more.
A type that holds itself is written by itself: it has bits of its own, and stands with "the others" in the object around it.
The names of types and the limits (`Between`, `Max`) are not in the text, as they do not change the bytes. See "When the type changes".
An enum whose items take four bytes stands there as `Enum.ReservedHighlightId:4`. So if Roblox gives another enum values above 65,535,
old saves with it are refused, and never read wrong. Until a version of Bloodmoon knows that enum, packing such an item is an error:
`material: Enum.Material.Late needs a newer version of Bloodmoon, as its number is above 65535`.

**What is checked.** Limits, literals and lengths, both ways: `toBuffer` gives an error where it is called, with the field
(`items[3].count: 70000 does not fit in u16`), and so does `fromBuffer`. So what one takes, the other takes.
`NaN` and infinity fit only `AnyNumber`. An `f32` must be no larger than the largest one, about 3.4e38, and a limit such as `Between<f32, 0, 0.1>` goes up to the `f32` that `0.1` becomes,
as one that starts at 0.7 starts at the `f32` of it, 0.699999988. Whatever the bytes are, `fromBuffer` gives a value of the type or one of its own errors, and it
makes a table for a list only when the bytes for that many entries are there.
There is no check sum: bytes that somebody changed into others that fit are taken. So are bits that nothing uses, a `boolean` byte above 1, the long form of
a small count, and a key that comes twice, of which the last one counts. `toBuffer` writes none of these. `-0` in a whole number comes back as 0.

**The largest:** a buffer of Roblox holds 1 GB. Unlike networking, `toBuffer` has no limit of 1,000 entries: a save that grew past it would
be lost. A type that holds itself, such as a folder of folders, may be 1,000 deep.

**What cannot be packed** is an error of the compiler, with the way to it: a function, an `Instance`, a `thread`, `unknown`, and a union whose members
`typeof` cannot tell apart, such as `{ a: number } | { b: string }`, which a tag repairs. Networking sends instances beside the buffer. A map or a set
with `f32` as its keys is an error too, as two that are rounded to the same number would be one entry. So is, for now, an object with more than about 170 fields,
as Luau has room for 200 variables in a function, and a tuple with `...` in it.

### The Luau of a type

For each type a file packs, the compiler writes up to three functions into that file. Networking calls the same ones.

```lua
local function sizeSave(save) … end                   -- how many bytes; only a number when that is fixed
local function writeSave(out, at, save, level) … end  -- returns where it ended
local function readSave(data, at) … end               -- returns where it ended and the value, or nil and why

local packed = bloodmoon.toBuffer(save, 0x1CAB752EEF03, sizeSave, writeSave)
local again = bloodmoon.fromBuffer(packed, 0x1CAB752EEF03, readSave)
local isOne = bloodmoon.isBufferOf(packed, 0x1CAB752EEF03)
```

The size is worked out first. In Lune that took about a third less time than a buffer that grows, for objects with strings, and the
buffer has the right length at once. `writeSave` for the `Save` above:

```lua
local function writeSave(out, at, save, level)
	local coins, items, saveLevel = save.coins, save.items, save.level
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	if saveLevel % 1 ~= 0 or saveLevel < 0 or saveLevel > 255 then
		error(`level: {saveLevel} does not fit in u8`, level)
	end
	buffer.writeu16(out, at, coins)
	buffer.writeu8(out, at + 2, saveLevel)
	at = bloodmoon.writeCount(out, at + 3, #items)
	for i = 1, #items do
		local item = items[i]
		at = bloodmoon.writeString(out, at, item)
	end
	return at
end
```

Several values may lie in one buffer, as the messages of networking do: `write` begins at any place, and `read` says where it ended.

### What `is` checks

The compiler reads the type and writes the check. A small one stands where the call was; a larger one is a function at the top of the
file, made once for each type.
Luau allows 200 locals at the top of a file. So the first 100 functions that the compiler writes for the library are a `local function`,
and the others are in one table: `_library.isSave(value)`. A file that declares more than 80 variables itself gets there sooner.

| Type | Check |
|---|---|
| `number` | A number, but neither `NaN` nor infinite. `AnyNumber` allows both |
| `u8` … `i32` | Also whole, and within the range |
| `Between<u8, 0, 100>` | Also from 0 to 100, both included |
| `Max<string, 20>` | At most 20 bytes, as `.size()` counts |
| An object | Every field that the type has. **More fields than that are allowed**, as in TypeScript |
| A list | The entries 1, 2, 3 … and no other key. So a table with names is no list, and neither is a list with a hole |
| A tuple | Each entry that the type has. **Entries after the last are allowed**, as fields are: `is<[string]>(["a", "b"])` says yes. After a `...`, as in `[string, ...Array<number>]`, every entry is checked and no other key may be there |
| `Map`, `Set`, `Record` | Every key and every value |
| `Vector3`, `Color3` and the like | What `typeof` says. A `NaN` inside one is not looked for |
| `Enum.KeyCode` | An item of that enum |
| `BasePart` | An `Instance` for which `IsA` says yes |
| `unknown` in a field | Nothing |

- **What it costs:** it goes through the whole value, once, and stops at the first thing that does not fit. For a list from a player, `Max` sets an end to that.
- **A type may hold itself.** A table that holds itself then ends in Luau's own "stack overflow". Neither JSON nor a remote can give such a table.
- **Not a value that is a `number` already:** TypeScript takes the `no` of `is<u8>(n)` to mean that `n` is no number at all, so nothing can be done with `n` there. Give it as `unknown`: `is<u8>(n as unknown)`.
- **An error at its place:** what cannot be checked, with the way to it, as in "`is` cannot check a function: `Save.items[].onUse`". That is functions, `any`,
  symbols, type parameters, promises, signals, objects of a class, lists with `undefined` in them, and an `Instance` with children of its own.
  A union of more than 500 types is an error too: Luau gives up on so long a line.
- **To TypeScript `u8` is a `number` both ways,** without a cast. One thing differs: `Record<u8, string>` takes no `{ 1: "a" }`. Write `Record<number, string>` or a `Map`.

## `bloodmoon/serialization`

```ts
import { serializer } from "bloodmoon/serialization";

const shoot = serializer<Shoot>();

const out = buffer.create(shoot.size(first) + shoot.size(second));
const at = shoot.write(out, 0, first); // returns where it ended
shoot.write(out, at, second);

const [after, value] = shoot.read(out, 0);
if (after === undefined) warn(value); // why there is none
```

It is for your own way of sending bytes. For one value, `toBuffer` is enough; for messages, `bloodmoon/networking`.

- `write` and `read` have nothing in front of the bytes, so the reader has to know which type comes. **Do not save them:** after a change of the type or
  of Bloodmoon the same bytes are read as other values, and nothing says so. For a save, use `toBuffer`. `shoot.toBuffer(value)` and
  `shoot.fromBuffer(data)` are those of `bloodmoon`, with the type in front.
- The type in `serializer<Shoot>()` says what is packed. For TypeScript a `{ coins: u8 }` also goes where a `{ coins: u8; gems?: u8 }` is asked for, and
  then no `gems` would be packed. So `Serializer<T>` has a part that only fits when both types have the same fields, through all levels (`Exact` in its
  declaration): `const saves: Serializer<Save> = serializer<Old>()` is TypeScript's error 2322, and so it is in a field, an argument or a return value.
- A `Serializer<u8>` does go where a `Serializer<number>` is asked for, as a `u8` is a `number` for TypeScript. It still packs a `u8`: 300 is an error
  then, and with `f32` a number is rounded. The same goes for limits. Without this, `keep(serializer<{ n: u8 }>(), { n: 5 })` would not compile for a
  `keep<T>(by: Serializer<T>, value: T)`.
- `write` needs room for `size(value)` bytes. Without it Luau stops with `buffer access out of bounds`, and what was written before stays.
- `read` takes any bytes, also those of a player: it gives a value of the type, or `undefined` and the reason. But `at` has to be 0, or what `write` or
  `read` returned. For several values in one buffer, a broken one can run into the next: compare `after` with where it should end if you know that.
- `shoot.code` is a number made from the format and the type: the code of `1;` with the text of the type behind it. When both ends have the same, they understand each other.
- What `toBuffer` cannot pack is an error of the compiler here too, an `Instance` included.

**Its Luau.** The compiler writes `sizeShoot`, `writeShoot` and `readShoot`, as for `toBuffer`, and a table that has them. The call is
`shoot.write(out, at, value, 2)`.

## `match`, and the other macros

`match` gives one value for each case. The compiler turns it into a plain `if`, and nothing is left to load.

```ts
import { match } from "bloodmoon";

const speed = match(state, { idle: 0, walk: 16, run: 24 });
const area = match(shape, "kind", {
	circle: s => math.pi * s.r ** 2,
	box: s => s.w * s.h,
});
```
```lua
local speed = if state == "idle" then 0 elseif state == "walk" then 16 elseif state == "run" then 24 else error(`match: no case for {state}`)
local area = if shape.kind == "circle" then math.pi * shape.r ^ 2 elseif shape.kind == "box" then shape.w * shape.h else error(`match: no case for {shape.kind}`)
```

A missing case is a type error, so the editor shows it: `Property 'run' is missing`. `_` is for all others, and has to be there when the
value can be `undefined`, any string or any number. The `error` at the end stays without it, for values that come from outside.

- **Only the case that fits is worked out,** unlike in an object that is made first. So a case can cost something.
- **A case that is a function is called with the value,** which has the type of that case. Written in place, its body takes the place of the
  call, also with statements in it. One from elsewhere, or with a `return` in the middle, is really called. To give a function, write `() => f`.
- **`return` in a case gives its value,** as in any arrow function, and the code after the `match` goes on. `break`, `continue`, `await` and
  `yield` of the code around it are TypeScript's own errors there. An `async` case gives its promise: `await match(...)`.
- **Cases are named by strings, numbers, `true` and `false`, and members of an enum,** `[Mode.Fast]: 2`.
- **The value is worked out once.** With three cases or more, the property that tells objects apart is read once too.
- **At most 400 cases,** since Luau cannot read an `if` of a thousand. A long list is better looked up in an object.
- **As a statement,** `match(shape, "kind", { circle: s => { ... }, box: s => { ... } })` becomes an `if` with `elseif`.
- An error at its place: cases, or the name of the property, that are not written in the call; `match` itself as a value; a case that can be a
  function or something else; a `LuaTuple` as the result. A value of a type parameter is a type error: give it a type that names the cases.

This comes from the older design of a package named `sugar` (#104), which this one replaces. Its rules now hold for the
whole library:

1. It is valid TypeScript, and the types carry the rules.
2. A program that does not use it compiles as before, byte for byte.
3. What the compiler writes in place reads like what a person would write.
4. A macro has a plain twin: the same program in ordinary TypeScript, which compiles to the same Luau. That
   defines the macro and tests it. What TypeScript cannot say, such as the packing of a message, is tested by running it.
5. What it does not support is an error at its place, never a guess.
6. What a macro writes is fast from the start: plain loops and no closures, each value read once, constants written inline, and no
   table that nobody needs. This needs no setting, since roblox-ts has no output of its own to match there.

| From the older design | Now | Why |
|---|---|---|
| `$match` | `match`, straight from `bloodmoon` | An import from `bloodmoon` already says that the compiler handles it, so the `$` can go |
| `$native`, `$defer`, `$dbg` | Not in the first version | 2 of 151 projects ask for native code; 24 use `finally`, which does what `$defer` would |
| `sum`, `groupBy`, `partition`, `minBy`, `maxBy` on arrays | Not in the first version | 20 projects add up with `reduce`; 2 call one of the others |
| `--strict`, two errors for traps of Luau | Belongs to `bloodmoon lint` | They are rules about code, and need no library |

## What is known of the build

`buildValue` and `packageVersion` of `bloodmoon`, which take the place of the macros of rbxts-transform-env that projects use most. The
compiler writes them out while it lowers a file (`lower/kit_build.blood`): no module of the library is loaded for them.

| In TypeScript | In Luau |
|---|---|
| `buildValue("PORT", 8080)` | the number that `PORT` has, or `8080` |
| `buildValue<number>("GROUP_ID")` | the number, or `nil` |
| `packageVersion` | the string of `package.json` |
| `if (buildValue("NODE_ENV", "production") === "development") { a() } else { b() }` | `do b() end` |

- A variable of the process goes before that of `.env`, which is read from the project's folder, so that a project gives the same Luau
  alone and with others. `NODE_ENV` has no rule of its own.
- A value stands in the Luau and can be read there. No message shows one, and a build that asked for one keeps nothing under
  `node_modules` for the next one.
- The `version` is that of the nearest `package.json`, in the project's folder or around it.
- `buildValue` that is not called is an error. As for the rest of the library, a namespace import and `export … from "bloodmoon"` are
  refused.

**Which code is left out.** Where a value of the build settles it, only the code that runs is in the Luau: for `if`, `?:`, `&&`, `||` and
`??`. A condition is settled when it is made of values of the build and literals, with `===`, `!==`, `<`, `>`, `!`, `&&`, `||`, `??`, `?:`
and a `const` of the same file. In `name && value` a plain name on the left has nothing to do, so a value that is false settles it too.
What runs something stays, such as `count() > 0 && value`. A loop keeps its body, and a `const` of another file is not known.
Imports stay: a file that only the left-out code imports is still built and loaded.

## Only what is used

### In our library: function by function

Decided: a game holds only the functions of our library that it uses. A game that calls `stream` and `shuffle` gets a file with those two functions, and what they need themselves:

```ts
import { stream } from "bloodmoon/maths/random";

const deck = stream(seed, "deck");
deck.shuffle(cards);
```
```lua
-- include/bloodmoon/maths/random.luau, written by the compiler
local function stream(seed, name) … end
local function shuffle(rng, list) … end
return { stream = stream, shuffle = shuffle }
```

This is safe for our library because we write it, under three rules:

- A module only declares functions. It does nothing when it is loaded. One that has to remember something as long as the game runs,
  as networking does, may begin with `local state = {}`, an empty table that its functions fill.
- A method such as `deck.shuffle(cards)` becomes a call of a function, `random.shuffle(deck, cards)`, as
  roblox-ts does for the methods of arrays. So the compiler sees every use. `deck[name]()` is an error, and so is giving `deck` to a
  function that asks for any object with a `shuffle`.
- The client and the server share one file, which holds what either of them uses.

The file begins with a line for each project that uses it, since the places of one game often share an `include` folder and are built one after the
other. What another project uses stays as long as its `tsconfig.json` is there. When nobody uses a module any more, its file goes.

### In the whole game: a report, never a removal

Decided: Bloodmoon removes nothing from a game. A command names the installed packages that nothing uses, much as
[knip](https://knip.dev) does for JavaScript, and the author decides:

```
$ bloodmoon unused
Packages in the game that nothing imports (1)
  @rbxts/react-vendor   package.json:14   2.0 MB   only stories lead to it

Modules loaded by a path that is worked out at run time, look there first (3)
  src/shared/util/loader-utils/index.ts:4
  @rbxts/cmdr
  @rbxts/lunit
```

The files a build writes stay those of roblox-ts.

**Why packages.** We followed our benchmark game and five public games from the scripts that Roblox starts, through every import. This is
what nothing reaches, in KB of Luau:

| Game | Its own code | not reached | Packages | not reached |
|---|---|---|---|---|
| benchmark, plain | 476 | 2 | 1,909 | 90 |
| benchmark, Flamework | 488 | 2 | 2,049 | 142 |
| lost-media/residential | 206 | 23 | 2,402 | 2,129 |
| Mirnu/last-roblox-project | 163 | 0.1 | 336 | 124 |
| Mirnu/Ultra-Horror | 83 | 0.5 | 2,099 | 121 |
| MianReplicate/Blink-Athena | 260 | 1 | 2,834 | 2,154 |
| FloofyPlasma-Studios/plant-ts, unfinished | 64 | 53 | 2,258 | 2,144 |

In three of the five public games it is mostly React, installed and not used by the game itself: 2 MB of Luau, 0.75 MB as
the packed file in the package. We did not measure what that costs a player.

**Why no removal.** Some modules are loaded in ways that no compiler can follow, and a game without them can break
with no error. 28 of 157 public projects `require` something worked out at run time. Residential loads its roads and
houses that way: without those files it would start, and have none.

**Set aside:** removing a game's own modules, which would save next to nothing in a finished game, and leaving out Flamework
services. `Flamework.ignite()` starts every service whose file was loaded, and in these games all of them were.

## Decided

The name `bloodmoon`; what is general straight from it, without a `std`; `maths`, with an s; only the functions a game uses; a
report on unused packages, and no removal.

- **The same seed gives the same draws for good.** A better method later gets a new name, and worlds made from a seed stay as they are.
- **A random stream that nobody can guess ahead comes later.** It costs about four times as much, and drawing on the server is enough for
  most games.
- **Random is built first:** it is the smallest, and it proves that only the used functions end up in a game. Then networking with `is`,
  `toBuffer` and `fromBuffer`, then splines, then `match`.
