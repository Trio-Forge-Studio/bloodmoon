# The plugin for Roblox Studio

What it does and the protocol are in [docs/studio.md](../../../docs/studio.md). This is how it is made.

| Where | What |
|---|---|
| `luau/main.server.luau` | Starts it: the button, the window, the connection |
| `luau/studio.luau` | All that is Studio's, in one table. No other module but `main` and `window` knows Studio |
| `luau/types.luau` | What the modules hand to each other, that table included |
| `luau/link.luau` | The connection as a whole: asks the person, goes on where it was, has changes applied one at a time |
| `luau/search.luau` | Asks the five ports which projects are served |
| `luau/line.luau` | One WebSocket: hands on the packets, says that we are here, notices silence |
| `luau/packet.luau` | Reads a packet |
| `luau/plan.luau` | Compares a packet with the place, and says what has to be done. Changes nothing |
| `luau/apply.luau` | Does it |
| `luau/values.luau` | Properties, attributes and tags: compares and sets them |
| `luau/memory.luau` | Which projects a person has let into a place |
| `luau/view.luau`, `luau/window.luau` | What the window says, and how it draws that |
| `files.blood` | A copy of the Luau for the program. `node packages/rojo/studio/copy.mjs` writes it, after each change of the Luau |
| `tests/speed.luau` | `lune run packages/rojo/studio/tests/speed [SCRIPTS] [KILOBYTES]`: how long it takes with a large game, and the longest time Studio would stand still |
| `plugin.blood` | `plugin_file`: the file for Studio's plugin folder |
| `tests/` | `node packages/rojo/studio/test.mjs [TEXT]` runs the tests, in Lune 0.11.0, and says whether `files.blood` is old |
| `tests/live.mjs` | `node packages/rojo/studio/tests/live.mjs PROGRAM [NAME...]`: the plugin in Lune with the real program, against what `pack` makes of the same folder |

`luau-lsp analyze` with Roblox's own types (`globalTypes.PluginSecurity.d.luau`) finds nothing in `packages/compiler/src/luau/`. The tests do not
run that.

## Whose an instance is

Before the plugin removes something at a new connection, it has to know whether that is the work of a person. An instance is
ours when this run of the plugin put it into the place, or found it there for a node of the project after a yes, and it is still in the
parent where that was. All others are the person's: what they made, copied or moved, and what is in it. When one of
those would go, the plugin asks and names it.

None of this is kept when Studio closes. After that, what a file that is gone has left in a saved place is asked about once. The other
way would be a mark on each instance or a list by names in Studio's settings: a mark would be saved with the game, and a name
could mean something the person has made since. A question too many is better than work that is lost.

- What goes is taken out of the place, not destroyed, and one change is one step for undo.
- When the plugin reads the whole tree again by itself, because a change was missed or something of ours is gone, it never removes what
  is the person's.
- Services, `Terrain`, the camera and the like are never removed. When the project does not name them any more, only what
  is ours in them goes.
- What is not `Archivable` stays: it is not saved with the place, and another plugin has put it there for a while.

## What Studio showed

Studio 0.751.0.7511598 on Windows, by `tests/reference/rojo/studio-trial.mjs`:

| Asked | What it does |
|---|---|
| Requests to this computer | `127.0.0.1` and `[::1]` are refused, "Request to private/reserved IP addresses is not allowed". The name `localhost` works, also when the game's "Allow HTTP Requests" is off, and nobody is asked for leave |
| A port where nobody listens | `HttpError: ConnectFail`, after 2.2 seconds |
| A WebSocket | Its address has to begin with `ws://`. A binary message comes as a string with the same bytes |
| A large answer | 20 MB arrive whole |
| `DeserializeInstancesAsync` | Reads our models, and keeps the order, the names, attributes and tags |
| `Source` | Takes fewer than 200,000 characters. `UpdateSourceAsync` takes more, and is tried next |
| Undo | The history has instances and their properties, not the code of scripts. What was taken out of its parent comes back |
| A property that can be read and not assigned, as `MeshId` | An error when it is assigned |
| `ResetPropertyToDefault` | Works for a number and a reference of a `Part` or an `ObjectValue`, not for `Workspace.Gravity`. So the program sends the default of a service |
| A playtest | The plugin starts in the place only. Changes arrive there while it runs, and not in the game that is played |
| Another file of the plugin | Studio does not load it by itself. The old one goes on, and says that Studio has to be restarted when the versions differ |

What is still only believed:

| Believed | If it is wrong |
|---|---|
| What cannot be read cannot be compared, so in the whole tree it counts as the same | Such a property is only set when it changes, and when the instance is new |
| A service loses a property in the project while the program is not running, so nobody sends the default | It stays, and the window says so |
| `UpdateSourceAsync` ends soon for an open script | After 5 seconds `Source` is set |
| `TryBeginRecording` gives nothing while another recording runs | The change is made without a step for undo |
| `Unloading` comes before the plugin is thrown away | The old connection ends when Studio throws the script away. The program sees 15 seconds of silence |
