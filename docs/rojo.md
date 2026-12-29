# Rojo's part, in Bloodmoon

What [Rojo](https://rojo.space) does for a Roblox project, done by the program that compiles it: make a
place or a model from a project file, write a sourcemap, and keep Studio up to date while you work.
Rojo decides. The same project gives the same instances with the same properties as Rojo 7.8.1, and
the project files people have work as they are.

What works, and what is still a plan, is said under "How far it is".

## Commands

| Command | Does | In Rojo |
|---|---|---|
| `bloodmoon pack [PROJECT] -o FILE` | A place or a model: `.rbxl`, `.rbxm`, `.rbxlx`, `.rbxmx`. `--plugin NAME` puts it in Studio's plugin folder, `--watch` makes it again after each change | `rojo build` |
| `bloodmoon sourcemap [PROJECT] [-o FILE]` | Which file each instance comes from. `--include-non-scripts`, `--absolute`, `--watch` | `rojo sourcemap` |
| `bloodmoon serve [PROJECT]` | Keeps Studio up to date with the files. `--port`, `--address`, `--allowed-hosts` | `rojo serve` |
| `bloodmoon tree [PROJECT]` | Writes the types of the instances in the game to `src/tree.d.ts`, see [below](#types-of-the-instances-in-the-game). `--place`, `--under`, `--check` | |
| `bloodmoon -w --serve` | Compiles after each change and sends what came of it to Studio, both in one program | `rbxtsc -w` beside `rojo serve` |

`PROJECT` is a project file or a folder with `default.project.json` in it, and the options are those of
Rojo. `rojo build` is not called `build` here because `bloodmoon` alone, and `rbxtsc build`, build the
TypeScript. A command is one only as the first word of the command line, so nothing that works today changes.

## Types of the instances in the game

`bloodmoon tree` writes `src/tree.d.ts`, so that `Workspace.Map.Shop.Counter` has a type, and `WaitForChild` and `FindFirstChild` give the
class of a child by its name. It is in `packages/tree/src/`. Who does not run the command has no such file, and all stays as it was.

```ts
interface Workspace_Map extends Folder {
	/** Model. May come to a player later, with all that is in it. @streams whole */
	readonly Shop: Workspace_Map_Shop;
	readonly [CHILDREN]: {
		Shop: Workspace_Map_Shop;
	};
}
```

- **The file belongs in the repository.** An editor, a build and continuous integration read the same text. `--check` writes nothing, and ends
  with 1 when the file is out of date.
- **From the project as it is once it is built**, whether it is or not: `packages/tree/src/compiled.blood` shows the sources as their output. What the scripts
  say is not read.
- **`serve` and `-w --serve` write the file again when the map changes**, once it is there (`packages/tree/src/keep.blood`). What to look at is what the last reading asked about
  files, as for a build. They write only when a name, a class or a mark is another one: a part that was moved or got another color changes nothing, and nothing is built again.
  Other packages in `node_modules` are seen at the next change of something else. When something is wrong, the file stays as it is and they say why.
- **The options can stand in `bloodmoon.json`**, and those on the command line go before them. `place` begins at the folder of that file. `serve` has no other way to know them:

  ```json
  { "tree": { "place": "map.rbxl", "under": "Workspace.Map" } }
  ```

- The first lines of the file say from which Rojo project and with which options it was written, with paths from its own folder. `serve` leaves a file of another project alone, so that
  serving `lobby.project.json` does not write the lobby over the types of the game. The command itself writes the file for the project that it is given.
- When the file was written with an option that neither the command line nor `bloodmoon.json` has now, `serve` leaves the file alone and says what to put there, as it could lose a map that only the place has. `--check` says it too, and the command itself writes, with a warning.
- **With `--place FILE` the project goes over that place**, as `serve` does it: for a map that only the place file has. Of a place or a model only the names, the classes and what says how a model streams are
  read, so an old value that `pack` would refuse does not matter here.
- `CHILDREN` stands for types alone. The file has it, and the calls that use it, at its end. It asks for `@rbxts/types` in its first lines, as the calls have to
  come behind Roblox's own.
- It is formatted as `bloodmoon fmt` does it in the project, so nothing changes in it afterwards.

What gets a line, so that nothing that is there looks as if it were not:

| Below one parent | In the file |
|---|---|
| A child with a name of its own | A line, with its children |
| Several of one name, also when one of them is a script | One line, with the nearest class that all have, and no children: the dot gives any one of them |
| More than 20 names that differ only by a number at the end, `Tile1` or `Wall (3)` | One line, ``[name: `Tile${number}`]: Part``. When two such lines would take the same name, only the shorter one stays |
| A name that Roblox's types have for the parent, such as `Name` or `PrimaryPart` | Only for `WaitForChild` and `FindFirstChild`. The dot gives Roblox's own |
| A script, a folder with only scripts, a package | None: `import` has their types |
| A name that is empty | None |
| A service or a `PlayerGui` that is no child of the game or of a player | `Instance`: its own class has the children that the real one has |

- `PlayerGui`, `PlayerScripts` and `Backpack` have the children of `StarterGui`, `StarterPlayerScripts` and `StarterPack`, for the two calls alone, as the copies come later.
- A class that the installed `@rbxts/types` lacks is the nearest one it has.
- When two types would have one name, the later one gets a number. Nobody has to write these names.
- **Above 2,000 instances and groups the file only has the names that the code uses**, and a line at its top says so (`packages/tree/src/used.blood`). A name counts when it is anywhere in the
  TypeScript of the project, its own declarations included, as a word or in quotes, and its parent has a line. The series with a number always stay. The types of the code are not asked: a name too many costs one line, and none is
  missing that the code writes. After you write a new name, run the command again; `serve` does it by itself. The place files of the public projects that we looked at have at most 416 instances and
  groups, so their files have them all.
- When that is still more than 2,000, the command refuses and the file stays as it was: `--under Workspace.Map.Shop` writes only that part.
- A project that has a type for `Workspace.Map` already is told where, and nothing is written. So is one with an index signature for `Workspace`, or with a global name `CHILDREN`.
- A `$path` to something that is not there is an error, as for `pack`. Only the output, the runtime library and the packages may be missing.
- Only a file that `bloodmoon tree` wrote is replaced, and a project can have only one. Where the one of the same Rojo project is there under another name, the command and `serve` find it, if `tsconfig.json` includes it. When it leaves `src/tree.d.ts` out, a warning says so.

**The types are those of the start of the game**, on the server. A script can move, rename or destroy anything, and a player may not have a part yet. Where a child may come later the comment
says so, with `@streams` for tools to find, or `@streams whole` when all that is in it comes along. This goes by
[Roblox's documentation](https://create.roblox.com/docs/workspace/streaming) and was not tried in a game yet:

| In `Workspace`, unless `StreamingEnabled` is off | |
|---|---|
| A part | `@streams` |
| A model | `@streams`, but nothing when `ModelStreamingBehavior` is `Legacy` |
| An atomic or a persistent model | `@streams whole`, and nothing on what is in it |
| Anything else | Nothing: it comes with its parent |

## First version

1. Read and write `.rbxl`, `.rbxm`, `.rbxlx` and `.rbxmx`, with the database of classes and default values.
2. Everything Rojo reads in a project: scripts with `init` files and `emitLegacyScripts`, `.rbxm` and `.rbxmx`,
   `.model.json`, `.meta.json`, `.json`, `.jsonc`, `.toml`, `.yaml`, `.csv`, `.txt`, projects within projects, `$path` that may
   be missing, `syncRules`, `globIgnorePaths`, `$attributes`, `$id` and the attributes that link instances.
3. `pack` and `sourcemap`.
4. `serve`, to Rojo's own plugin in Studio.
5. `-w --serve`.

Later, or not at all: `upload`, `syncback`, writing back what was changed in Studio (`rojo serve` calls that
two-way sync, and it is an experiment there too), `init`, `fmt-project`, installing the plugin, a plugin of our own.

## Serving

Two parts, in `packages/rojo/src/place/serve/`, that know little of each other:

- **The session** holds the tree of instances as Studio should have it, and a list of changes with a number each.
  It says which change a build of the compiler ended with, and which change each listener has had. It knows
  nothing of HTTP. Whoever has new contents for some files tells it, from the disk or from memory.
- **The door** (`door.blood`) has the port and the connections, and two protocols on them. One is Rojo's, version 5: MessagePack
  over HTTP, and a WebSocket for the changes. The other is that of our own plugin, under `/bloodmoon`, in `packages/rojo/src/place/serve/own/`
  ([studio.md](studio.md)). What they hand out is read from the session.

Our plugin answers which change is applied, and the session knows by that which build runs in Studio. Rojo's plugin says
nothing of the kind: with it, a session knows what was sent, not what was applied.

**New contents come in by one function**, `place.serve.changed(paths, handed, shown, door)` in `feed.blood`: these files have
changed, been made or gone. It reads the smallest parts of the tree that can tell (`spot.blood`), puts them in,
and wakes the door. Without paths it reads the whole project, and the door goes on answering meanwhile. What came of
that is thrown away when something else changed before it was done; after three such times everybody waits for it. It reads through `std.sys.Fs` alone, so the
compiler can give contents that are not on the disk yet with a layer of it. `serve` calls it when the system tells
of a change and files have stayed as they are for 10 ms, 50 ms when something is gone or empty; and for
the whole project every 10 seconds, for places the system cannot tell of.

A changed file leaves nothing behind for good: contents that no node and no kept change has any more are forgotten, and the
changes kept for a plugin that comes back are at most 1,000, holding at most 64 MB.

**`bloodmoon -w --serve`** (`live.blood`, `packages/rojo/src/place/serve/live.blood`) is both programs in one, with `--port`, `--address` and
`--allowed-hosts`. The compiler runs as it does without `--serve`, but each build over a layer of `std.sys.Fs`, `Passing`,
that notes the path of each file it opens to write. The layer is not around the waiting: under one, Blood does not let
the system tell of changes, and the compiler would ask for the time of every file again and again. A build writes all its
Luau in a row and then reads something, and that ends the row: the paths are handed over, and the thread of the door calls
`changed` at once, without waiting for the system. So:

- What one build writes in a row is one message. Files that are only copied are written one by one, after the Luau, and may be more.
- What it writes where the served project has nothing, as its notes for the next build, is not handed over.
- What it removes goes with what it writes next, or when the system tells of it.
- What the system tells of is not taken in while a row is being written, and takes along what is handed over.
- The door is open from the start, so that a port that is taken is known before the first build, but nobody is answered until the project
  can be read. With the output of an earlier run that is at once, and otherwise after the first build.
- Hand-overs are counted, and a change in the session has that number as its `build`.

What ours does otherwise than Rojo, on purpose:

- Where a file has a mistake, that part stays as it was and all others go on, also when the project file
  is wrong or a folder it names is gone. Rojo takes the folder out of Studio, and does not hear of it when it is back.
- An optional `$path` that comes later is seen, and a `Ref` by attributes follows its target when that comes or goes.
- Of several children that are called alike, the same ones keep their ids, not the first ones.
- `/api/open` opens nothing and says 403. `/api/write` changes no file and answers what Rojo answers when it
  cannot write something. The change stays in Studio alone, and the terminal says once to turn two-way sync off.

### Connecting without a click

What Rojo's plugin 7.8.1 offers, by its release notes and pull requests; none of it needs anything from the server:

- **Auto reconnect** (since 7.6.0, off at first): when Studio opens, or while it looks for a server, the plugin
  connects by itself if the project that is served is the one this place was last connected to. So the
  first connection of a place needs a click, and no later one does.
- **Confirmation**: `Never`, or `Initial`, which asks once in a run of Studio. With any other, a person has to accept the first changes.
- **Auto connect in playtests** (an experiment, off at first): the server of a playtest connects to the same address.
- A plugin action for connecting, which a key can be given to.

The plugin looks on the address and port it was last given, `localhost:34872` at first. So whoever wants this
keeps to one port for each project: `servePort` in the project file. The settings are Studio's, on the machine of
the person: Bloodmoon does not write them.

## Rojo's protocol, as seen

What `rojo serve` 7.8.1 says, found by talking to it. `node tests/reference/rojo/protocol.mjs PROGRAM` holds a program to it, and
with `rojo` as the program it prints Rojo's side.

Everything under `/api` is MessagePack, with maps for structs. An id is 32 hexadecimal digits, and 32 zeros are
no instance. The session is a UUID, a new one for each run. No answer is compressed or cached.

| Request | Answer |
|---|---|
| `GET /api/rojo` | `sessionId`, `serverVersion`, `protocolVersion` 5, `projectName`, `expectedPlaceIds`, `unexpectedPlaceIds`, `gameId`, `placeId` (nil where the project says none), `rootInstanceId`. It stays as it was at the start when the project file changes |
| `GET /api/read/ID,ID` | `sessionId`, `messageCursor`, `instances`: a map by id of these and everything below them. An id that nobody has is left out |
| `GET /api/socket/CURSOR` | A WebSocket. The cursor is a `u32` |
| `POST /api/serialize` `{ sessionId, ids }` | `sessionId`, `modelContents`: a binary model, a `Folder` with an `ObjectValue` for each id, in order, repeated ones too. The id is its `Name`, and its `Value` is its one child: the instance, without its own children. For what a plugin cannot make by itself |
| `POST /api/ref-patch` `{ sessionId, ids }` | `sessionId`, `patch`: an update for every instance with a `Ref` to one of the ids, with those properties alone |
| `POST /api/write` `{ sessionId, removed, added, updated }` | `sessionId`. Two-way sync. Rojo answers this also for what it cannot write, and says so only in its own terminal |
| `POST /api/open/ID` | Opens the file in the editor of the person. Only for who comes from the machine itself: 403 `Forbidden` for all others |
| `GET /`, `GET /show-instances` | HTML for a person |

An instance is `{ Id, Parent, Name, ClassName, Properties, Children, Metadata: { ignoreUnknownInstances } }`, `Children` a list of ids.

A message on the socket is binary: `{ sessionId, packetType: "messages", body: { messageCursor, messages } }`. The cursor
is the number of the last of the messages, and the first message after the start has 1. A message is
`{ removed: [ID], added: { ID: instance }, updated: [{ id, changedName, changedClassName, changedProperties, changedMetadata }] }`.
Nil means as before; a property that is nil goes back to its default. What is added comes with everything below it, each
in the map. What is removed may name a folder alone, or first what is in it.

**Cursors.** A socket gets at once, in one packet, every message after its cursor, and then each new one. With a cursor
that is not reached yet it hears nothing until it is passed. Each socket has its own, and many can listen.
A plugin reads the tree, and opens the socket with the `messageCursor` it was given.

**Values.** A property is a map with one entry, the kind and the value: the shape of a project file in full, `{ "Vector3": [0, 1, 2] }`.
Numbers of 32 and 64 bits are floats of that size, never whole numbers, and infinite ones and NaN are floats like the others.
Whole numbers are as short as they can be. An enum is its number, a `UniqueId` 32 digits, `BinaryString` and `NetAssetRef`
base64 text (not binary), a `Ref` the id. `Content` is `"None"`, `{ Uri }` or `{ Object }`. Sets of axes and faces are lists of names.
**A `SharedString` is left out**, in a tree and in a message, where a change of one gives an update that changes nothing; when
the property goes away, that is told. No other kind and no property is left out by its name, `UniqueId` and `HistoryId` included.

**When files change.** Each event of the file system makes a message of its own, so a file that is renamed is one removed and
then one added, with a new id. An instance keeps its id while its file stays, also when its class changes: a folder that gets an
`init` file is updated. Inside a model, children are matched by name and class. A `Ref` to an instance that comes
later is set only when the file with the `Ref` is read again. A project file with a mistake changes nothing.

**Errors** are `{ kind, details }`: 400 `BadRequest` for ids, bodies, cursors and another session, 404 `NotFound` for a route it does not
have or another method, `HEAD` included, 404 with `BadRequest` for `/api/open` of what has no file, 500 `InternalError` for a WebSocket without
key or version 13. Outside `/api` the same comes as JSON. A path is compared as it is written, without `%` and without what follows `?`.

**HTTP and frames.** 1.1 with `keep-alive`, chunked bodies and `Expect: 100-continue`; more than 100 headers is 431, what is no HTTP is 400 without
a body. Rojo sends no pings and answers those it gets. What a client sends is ignored. It leaves without a close frame of its own when one comes, or a frame that is wrong.

**Who may ask.** `Host` has to be `localhost`, `127.*`, `[::1]`, the address that is served on when it is one of a private network, or one of the
allowed hosts; with the port or without one. `Origin` is checked the same way when it is there, whatever its scheme. A user name
in front, a wrong port, no `Host` at all, or `Origin: null` are refused with a 404 that says `Not Found` in plain text and nothing of Rojo.
Capitals do not matter, a zone after `%` is dropped, and `::ffff:127.0.0.1` is `127.0.0.1`. On `0.0.0.0`, `::` or a public address nobody is
checked, unless hosts are listed. A listed host has no port and no scheme. `--allowed-hosts` replaces `serveAllowedHosts`.
Every address but the machine's own gives a warning at the start.

## Speed

Rojo waits 50 ms after a file has changed, and needs 73 to 120 ms from the written file to the push (7.7.1, Windows,
600 files). A second program that waits for files can hardly be better. The gain is in not waiting: the compiler knows
which outputs it is writing and has them in memory. `node tests/reference/rojo/speed.mjs --bloodmoon PROGRAM` measures, from the saved `.ts` to
the message on the socket, `rbxtsc -w` with `rojo serve` and `bloodmoon -w` with `rojo serve`, and `bloodmoon -w --serve`.

Milliseconds on Linux, the median of 20 edits, with Rojo 7.8.1. "Written" is when the Luau is on the disk:

| | 5 files, saved to sent | written to sent | 2,401 files, saved to sent | written to sent |
| --- | ---: | ---: | ---: | ---: |
| `rbxtsc -w` and `rojo serve` | 497 | 52 | 3,494 | 64 |
| `bloodmoon -w` and `rojo serve` | 185 | 52 | 785 | 53 |
| `bloodmoon -w --serve` | 137 | 1 | 754 | 7 |

These were taken before the watch mode looked at fewer files, as it does since 0.1.0-alpha.3.

A build that asks for none of this does none of it: no thread, no socket, no database.

## Where things are

| Where | What |
|---|---|
| `packages/rojo/src/place/` | Instances and their values (`node.blood`, `value.blood`), the database of classes, the commands |
| `packages/rojo/src/place/binary/` | `.rbxl` and `.rbxm`, and the attributes in them |
| `packages/rojo/src/place/xml/` | `.rbxlx` and `.rbxmx` |
| `packages/rojo/src/place/files/` | From a project file to a tree of instances; the sourcemap |
| `packages/rojo/src/place/serve/` | The session and Rojo's protocol; that of our own plugin in `own/` |
| `packages/rojo/src/paths/` | Project files as the compiler needs them: where a module is in Roblox |
| `tests/fixtures/place/` | Projects, and what Rojo makes of each |
| `tests/reference/rojo/` | Fetches Rojo and runs it, to compare |

`packages/rojo/src/place/classes.blood` is written by `node tests/reference/rojo/database.mjs`; `tests/reference/rojo/pin.mjs` has the versions.

## License

Rojo is under MPL-2.0 and Bloodmoon under MIT. **Nobody who works on this reads Rojo's source to copy or
translate it, that of its plugin included.** What Rojo does is known from its documentation, its release notes, its file formats,
and from running the released program and looking at what it writes, says and sends. rbx-dom, with the
file formats and the database, is under MIT: it may be translated, and is in `THIRD_PARTY_NOTICES.md`.

## How far it is

`pack` and `sourcemap` work, with `--watch` too. They read everything that "First version" lists, and give what Rojo 7.8.1
gives: the same XML byte for byte, the same chunks in a binary file, the same sourcemap, and the same projects refused. That holds for the
projects of `tests/fixtures/place`, for the test files of rbx-dom, and for the 104 project files of 65 public repositories. The compressed
bytes of a binary file are others, as they come from another LZ4.

`serve` answers and tells what Rojo does for the cases of `tests/reference/rojo/protocol-cases.mjs`, but for what "Serving" lists. It has not met
Studio yet.

`-w --serve` sends what a build writes. `node tests/reference/rojo/live.mjs PROGRAM` holds it to `serve`, with edits that come at bad
moments, and `node tests/reference/rojo/own.mjs PROGRAM` holds `serve` to what our own plugin needs. Nothing under "Later, or not at all" is there yet.

`node tests/reference/rojo/compare.mjs PROGRAM FOLDER...` holds a program to Rojo over all the projects in some folders, and
`node tests/reference/rojo/models.mjs --tool PROGRAM` over models and places in both formats.

What is not as in Rojo, on purpose:

- **A property that a script can set and no file has becomes the one that a file has**, since the project says it. Rojo leaves it out:
  - the `CFrame` for the `Position`, `Orientation` or `Rotation` of a part, and for the `Position`, `Orientation`, `Axis` or `SecondaryAxis` of an attachment;
  - `TimeOfDay` for `ClockTime`, to the second; `Disabled` for the `Enabled` of a script; `WorldPivot`, `Health` and `InputSink` under the names that files have for them;
  - `Velocity` for `AssemblyLinearVelocity`, `RotVelocity` for `AssemblyAngularVelocity`;
  - the property of today for an old one, such as `TextColor3` for `TextColor`, `TextSize` for `FontSize` or `PlaybackSpeed` for `Pitch`.

  Of two that mean the same one the later counts, so a `.meta.json` can move a part of a model. For one that no file keeps, as the
  `CameraOffset` of a `Humanoid`, `pack` prints a warning. `serve` sends all of them as they are, since a plugin can set them.
  All are in `packages/rojo/src/place/settle.blood`.
- With `--watch`, a sourcemap is also made again when only a name in the project file or a `.meta.json` has changed. Rojo
  waits for the next script that comes or goes.
- A `.meta.json` with the property `Name` is read without it, with a warning. In a `.model.json` it is refused. Rojo writes the name twice.
- When a model is the whole project and is written as a model again, a reference in it to its top instance stays one, and
  an empty reference of its top instance is written. Rojo writes the number of an instance that is not there, and leaves the empty one out.
- A project file without a name that is not called `default.project.json` is refused. Rojo ends with a crash.
- YAML that begins with a byte order mark or a tab, or says it is of version 3, is refused, and so are a day in TOML that no
  month has and `+0x1`. Rojo takes them.
- YAML with a tab after `a:`, a number in TOML that is too large, as `1e400`, and XML with a prefix that nothing declares are
  taken. Rojo refuses them.
