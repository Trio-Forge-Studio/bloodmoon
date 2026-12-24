# Rojo's part, in Bloodmoon

What [Rojo](https://rojo.space) does for a Roblox project, done by the program that compiles it: make a
place or a model from a project file, write a sourcemap, and keep Studio up to date while you work.
Rojo decides. The same project gives the same instances with the same properties as Rojo 7.8.1, and
the project files people have work as they are.

This page is a plan first. What works is said under "How far it is".

## Commands

| Command | Does | In Rojo |
|---|---|---|
| `bloodmoon pack [PROJECT] -o FILE` | A place or a model: `.rbxl`, `.rbxm`, `.rbxlx`, `.rbxmx`. `--plugin NAME` puts it in Studio's plugin folder, `--watch` makes it again after each change | `rojo build` |
| `bloodmoon sourcemap [PROJECT] [-o FILE]` | Which file each instance comes from. `--include-non-scripts`, `--absolute`, `--watch` | `rojo sourcemap` |
| `bloodmoon serve [PROJECT]` | Keeps Studio up to date with the files. `--port`, `--address`, `--allowed-hosts` | `rojo serve` |
| `bloodmoon -w --serve` | Compiles after each change and sends what came of it to Studio, both in one program | `rbxtsc -w` beside `rojo serve` |

`PROJECT` is a project file or a folder with `default.project.json` in it, and the options are those of
Rojo. `rojo build` is not called `build` here because `bloodmoon` alone, and `rbxtsc build`, build the
TypeScript. A command is one only as the first word of the command line, so nothing that works today changes.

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

Two parts, in `place/serve/`, that know little of each other:

- **The session** holds the tree of instances as Studio should have it, and a list of changes with a number each.
  It says which change a build of the compiler ended with, and which change each listener has had. It knows
  nothing of HTTP. Whoever has new contents for some files tells it, from the disk or from memory.
- **A door** speaks to one kind of plugin. The first and only one now is Rojo's protocol, version 5: MessagePack
  over HTTP, and a WebSocket for the changes. What it hands out is read from the session.

A plugin that answers "build 42 is applied" needs a second door, and nothing else. Rojo's plugin says
nothing of the kind: with it, a session knows what was sent, not what was applied.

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

## Speed

Rojo waits 50 ms after a file has changed, and needs 73 to 120 ms from the written file to the push (7.7.1, Windows,
600 files). A second program that waits for files can hardly be better. The gain is in not waiting: the compiler knows
which outputs it is writing and has them in memory. `node oracle-rojo/speed.mjs` is to measure, from the saved `.ts` to
the message on the socket: `rbxtsc -w` with `rojo serve`, `bloodmoon -w` with `rojo serve`, and `bloodmoon -w --serve`.

A build that asks for none of this does none of it: no thread, no socket, no database.

## Where things are

| Where | What |
|---|---|
| `place/` | Instances and their values (`node.blood`, `value.blood`), the database of classes, the commands |
| `place/binary/` | `.rbxl` and `.rbxm`, and the attributes in them |
| `place/xml/` | `.rbxlx` and `.rbxmx` |
| `place/files/` | From a project file to a tree of instances; the sourcemap |
| `place/serve/` | The session and Rojo's protocol |
| `rojo/` | Project files as the compiler needs them: where a module is in Roblox |
| `golden/place/` | Projects, and what Rojo makes of each |
| `oracle-rojo/` | Fetches Rojo and runs it, to compare |

`place/classes.blood` is written by `node oracle-rojo/database.mjs`; `oracle-rojo/pin.mjs` has the versions.

## License

Rojo is under MPL-2.0 and Bloodmoon under MIT. **Nobody who works on this reads Rojo's source to copy or
translate it, that of its plugin included.** What Rojo does is known from its documentation, its release notes, its file formats,
and from running the released program and looking at what it writes, says and sends. rbx-dom, with the
file formats and the database, is under MIT: it may be translated, and is in `THIRD_PARTY_NOTICES.md`.

## How far it is

`pack` and `sourcemap` work, with `--watch` too. They read everything that "First version" lists, and give what Rojo 7.8.1
gives: the same XML byte for byte, the same chunks in a binary file, the same sourcemap, and the same projects refused. That holds for the
projects of `golden/place`, for the test files of rbx-dom, and for the 104 project files of 65 public repositories. The compressed
bytes of a binary file are others, as they come from another LZ4.

`serve` and `-w --serve` are not there yet, nor is anything under "Later, or not at all".

`node oracle-rojo/compare.mjs PROGRAM FOLDER...` holds a program to Rojo over all the projects in some folders, and
`node oracle-rojo/models.mjs --tool PROGRAM` over models and places in both formats.

What is not as in Rojo, on purpose:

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
