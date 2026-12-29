# From the editor into Studio, without Rojo

`bloodmoon -w --serve` is the one command that runs all day: it compiles what you save and puts it into Roblox Studio, through a
plugin of its own. Nothing of Rojo has to be installed. A project that uses Rojo goes on as before: the project files are the
same, and Rojo's plugin can connect to the same port at the same time ([rojo.md](rojo.md)).

This is the design. What works is said under "How far it is".

## Why a plugin of our own

Rojo's plugin works with `bloodmoon serve`, and stays supported. Ours gives what that one cannot, whatever the server does:

- **Nothing else to install.** The program has the plugin in it and writes it into Studio's plugin folder. So the two always speak
  the same version of the protocol.
- **It says what Studio has.** Rojo's protocol only sends. Ours answers which change is in the place, how long it took and what
  failed, and the terminal shows it.
- **It connects by itself** when Studio opens or the program starts again, and goes on where it was.
- **It has less to do.** A changed script is its new source and nothing else. All other values are decoded by Studio, from a
  binary model, not by Luau code. That also sets what a plugin cannot set property by property.

What Rojo's plugin has and ours will not have at first: a view of each difference before it is applied, and writing back from Studio.

## Commands

| Command | Does |
|---|---|
| `bloodmoon studio` | Installs the plugin in Studio's plugin folder, and says where. `--remove` takes it away |
| `bloodmoon -w --serve` | Compiles, and keeps Studio up to date |
| `bloodmoon serve` | The same without compiling, for a project that is Luau already |

The plugin is installed once, when the user asks for it. `serve` without a plugin says in one line how to install it. When an
older version of ours is there, `serve` replaces it with its own.

With no port given, by option or project, and 34872 taken, the next free one up to 34876 is used. The plugin asks all five, so two
projects can be served at once. A port that was given is used or is an error, as now.

Where `127.0.0.1` is served, which is so with no `--address`, `::1` is too: `localhost` is both, and Studio on Windows tries `::1` first. Without
it each new connection took about 200 ms longer. If the machine has no `::1`, or another program has the port there, nothing is said.

## The protocol

Everything is under `/bloodmoon` on the port of `serve`, for the same hosts as Rojo's part. Ids are the numbers of the nodes, as
decimal strings where they are keys. A string in JSON is UTF-8; code never is in JSON.

| Request | Answer |
|---|---|
| `GET /bloodmoon` | JSON: `protocol` (1), `version`, `session` (a UUID, another for each run), `project`, and where the project says so `placeIds`, `blockedPlaceIds`, `placeId`, `gameId` |
| `GET /bloodmoon/tree` | A packet with the whole tree, all nodes `new` |
| `GET /bloodmoon/changes?session=ID&after=NUMBER` | A WebSocket. Each change after that number is one binary packet, those missed first |

**A packet** is a length of 4 bytes (little endian), so many bytes of JSON, and then plain bytes that the JSON points into: a range is
`[from, length]`, from the end of the JSON. The JSON:

```
{ "number": 42, "build": 17,
  "removed": ["12"],
  "nodes": [
    { "id": "3", "source": [0, 512] },
    { "id": "9", "new": true, "parent": "3", "name": "Lamp", "class": "Part", "set": ["Color", "Size"], "refs": { "X": "3" } } ],
  "model": [512, 2048] }
```

- `number` is the change the tree has after it. `build` is the build of the compiler it came from, or absent.
- `removed` names the topmost nodes, what is below them goes with them.
- `nodes` has a parent before its children. `new` ones have `parent` (but for the root), `name`, `class`, and `keepsUnknown`
  (`$ignoreUnknownInstances`) when it is true; others only what is different: `name`, `keepsUnknown`, `source`, `set`, `cleared`, `refs`.
- `class` in a node that is not `new` means: make this instance anew, with that class. `set`, `source` and `refs` are then all it has, and
  its children move over. The class is another one, or the same when a property has changed that no script can assign, as
  `MeshId` of a `MeshPart`. References of other nodes to it are in the same packet again, as their `refs`.
- `source` is a script's code. A new or changed script with no other property needs nothing else, and no model.
- `model` is a binary model with one instance for each node that has `set`, all at the top, each with the id as its `Name` and the
  properties that `set` lists. For a class that a model cannot hold, such as `Lighting`, a `Folder` stands in. Attributes and tags of the
  node are `set` as `Attributes` and `Tags`, and are those of this instance, also of a `Folder` that stands in.
- What this instance cannot hold itself is an attribute of a child `Folder` of it called `Values`: all other properties of a service, and
  those a script can assign but no model file has, as `Position` of a `Part`. A number is a double there, an enum its number, a
  `Content` a string. A name in `set` is read from `Values` if it is there, and else from the instance. `Values` is removed before the
  instance is used. What is no kind of attribute, or no script may assign, is left out with a warning that names file and property.
- `set`, `cleared` and `refs` use the names of today, `Color` and not `BrickColor`. A model may hold more than `set` lists: what only
  Studio itself needs to know of a new instance.
- `cleared` names properties that go back to the default of the class. What Studio cannot make, as a service, does not tell its defaults:
  there `set` has the name too, and the model has the default.
- `refs` are properties that name another node, by id, or `""` for none.

When the session is another one, or the changes after `after` are forgotten, the socket gets the JSON text `{"again":true}` and closes:
the plugin reads the tree again.

**The plugin says**, as JSON text on the socket: `{"applied":42,"ms":3,"failed":[{"id":"9","what":"…"}]}` after each packet, and every
10 seconds `{"here":42}`, which is answered with `{"here":NUMBER}`. No answer for 15 seconds means the connection is gone. With `applied`,
`Session` knows which build runs in Studio.

## What the plugin does

**Connecting.** Only in edit mode, never in the server or client of a playtest. While it is not connected it asks the five ports every
2 seconds. It takes a project that this place may have (`servePlaceIds` and the others). With more than one, the one this place had last, or
it lets the user choose.

**The first time** a project and a place meet, it asks: the name of the project, how many instances are added, changed and removed. After
yes it is remembered for the place, or for this run of Studio when the place is not published. After that it only asks again when
connecting would remove instances that it did not put there. Nothing is changed before a yes.

**The whole tree** is compared with the place: services by their class, other children by name and class. What is the same stays,
with its selection and its open editors. What is only in Studio is removed, unless its parent keeps unknown instances. So a new
connection to a place that is up to date changes nothing.

**A change** is applied in this order: removed, new and changed, references. A script that is open in the editor is
changed through `ScriptEditorService`. What fails is said and the rest goes on.

**Undo.** One change is one step for undo, but Studio has no history of the code of scripts. So Ctrl+Z after a script was saved
takes back something older, maybe an instance that came from a file. The plugin sees that one of its steps was undone and says so. Nothing
is put back by itself. Disconnect and Connect compares the whole tree again, and leaves what the person has made since.

## What happens when

| | |
|---|---|
| Studio is closed, or opened later | The program holds the tree. The plugin connects within 2 seconds and gets all of it |
| The program stops and starts again | The plugin waits, connects again by itself and compares |
| The connection breaks while both run | It goes on after the last change it had, up to 1,000 changes back, with 64 MB of contents at most |
| A build has errors | Nothing is sent. Studio keeps the last build that worked |
| A file is deleted or gets another name | The old instance is removed and a new one added, in one change where it is one build |
| A model, `.json`, `.toml`, `.csv`, `.txt`, `.meta.json` or plain Luau changes | The same way as code, without a build |
| `default.project.json` changes | The tree is read again and the difference is sent. A mistake in it changes nothing and is said in the terminal |
| A playtest runs | The place in edit mode is changed, not the running game |
| A synced script was changed in Studio | The file wins the next time that script changes or Studio connects |

## From the compiler, by way of the disk

Files are handed over by their paths and read again from the disk. Holding them in memory instead was measured on Linux: reading them
again takes 0.5 ms in a game of 600 files and 1.1 to 1.6 ms in one of 2,401, of about 750 from saving to sending. On GitHub's Windows
machines it takes 1.3 to 3.6 ms, and 9 to 13 ms with Defender looking at each file. The whole way hardly tells the two apart: 82 to
86 ms in a small project, 406 ms both times in one of 2,401 files. So the detour stays: Studio has what is on the disk, whoever wrote
it, and there is one way in. It is worth another look once a build of a large project takes less than 100 ms.

## Trying it without Studio

`packages/rojo/studio/` has the plugin, in Luau. All that is Studio's comes in through one table, so the same code runs in Lune: the instances
and the reading of models are those of Lune's `roblox` library, and the rest is a small stand-in. The tests connect it to the real
program and compare the place with what `bloodmoon pack` makes of the same folder.

A stand-in cannot tell what Studio itself does. That is what the trial is for: a script that installs the plugin, opens an empty place,
makes the edits and reads from the plugin's answers whether each arrived. A second plugin, of the trial's own, only reads the place and
tells the script what it sees. `node tests/reference/rojo/studio-trial.mjs PROGRAM` is that script, and
[studio-trial.md](../tests/reference/rojo/studio-trial.md) says what the person beside it does.

## License

As for all of this: nobody who works on it reads the source of Rojo or of its plugin. This protocol and plugin are made
from Roblox's documentation of Studio and from our own server.

## How far it is

`serve` and `-w --serve` work through Rojo's plugin and through our own. The server's half of the protocol is in `packages/rojo/src/place/serve/own/`:
`node tests/reference/rojo/own.mjs PROGRAM` talks to it as the plugin does. `bloodmoon studio` installs the plugin, `serve` replaces an older
one and takes the next port when 34872 is taken.
