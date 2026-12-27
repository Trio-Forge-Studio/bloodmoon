# The plugin for Roblox Studio

What it does and the protocol are in [docs/studio.md](../../docs/studio.md). This is how it is made.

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
| `files.blood` | A copy of the Luau for the program. `node place/studio/copy.mjs` writes it, after each change of the Luau |
| `tests/speed.luau` | `lune run place/studio/tests/speed [SCRIPTS] [KILOBYTES]`: how long it takes with a large game, and the longest time Studio would stand still |
| `plugin.blood` | `plugin_file`: the file for Studio's plugin folder |
| `tests/` | `node place/studio/test.mjs [TEXT]` runs the tests, in Lune 0.11.0, and says whether `files.blood` is old |
| `tests/live.mjs` | `node place/studio/tests/live.mjs PROGRAM [NAME...]`: the plugin in Lune with the real program, against what `pack` makes of the same folder |

`luau-lsp analyze` with Roblox's own types (`globalTypes.PluginSecurity.d.luau`) finds nothing in `luau/`. The tests do not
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

## What only Studio can show

Nothing here has met Studio yet. The facts are from Roblox's reference and the API dump of Studio 0.751, and this is what they
do not say for sure:

| Believed | If it is wrong |
|---|---|
| A binary message of a WebSocket comes as a string with the same bytes | The plugin sees that it is no packet, or from the number in the answer to `here` that one is missing, and reads the whole tree by HTTP instead, for each change. The window says so |
| The address of a WebSocket begins with `ws://` | The next try, 2 seconds later, takes `http://`, and so on in turns. The window has Studio's error |
| `CreateWebStreamClient` may reach `localhost` from a plugin | The window has Studio's error. Nothing is changed in the place |
| `RequestAsync` works for a plugin without "Allow HTTP Requests" in the game's settings | The window has Studio's error, which names the setting |
| Studio asks once whether the plugin may reach `localhost`, and a request waits for the answer | Were it to ask for each port, there would be five questions. After a no the window has the error, and it asks the ports every 10 seconds only |
| A port where nobody listens gives an error with `ConnectFail`, `refused` or `timeout` in it | Its error stands in the window as long as there is no program |
| An answer of many MB arrives whole | The lengths in the packet do not fit: "cut off" stands in the window, and nothing is changed |
| `DeserializeInstancesAsync` reads our models | Scripts still work, as they need no model. The failure is told, and new instances have the default properties |
| It keeps the names of the instances at the top, which are the ids | They are taken by their order, when there are as many as asked for |
| `Enum:FromValue` gives the item for a number | The number itself is assigned, which Roblox takes too. Else the property is told as a failure |
| What cannot be read cannot be compared, so in the whole tree it counts as the same | Such a property is only set when it changes, and when the instance is new |
| A property that can be read and not assigned, as `MeshId`, gives an error when it is assigned | Without an error the plugin would think it done; the next comparison finds it again |
| `ResetPropertyToDefault` works for all properties, references too | The value of a new instance of the class is taken; for a class that cannot be made it is told as a failure |
| `Source` takes any length | `UpdateSourceAsync` is tried next, then it is told as a failure |
| `UpdateSourceAsync` ends soon for an open script | After 5 seconds `Source` is set |
| What was taken out of its parent comes back with undo | Undo of a removal does nothing. The files still have it: Disconnect and Connect, or the next change of it, brings it back |
| After an undo the program's next change of the same thing finds the instance gone or old | It is made again, or the file's code is set. Until then the undone state stays |
| `TryBeginRecording` gives nothing while another recording runs or in a playtest | The change is made without a step for undo |
| `RunService:IsEdit()` is false in the server and the clients of a playtest, and true in the place itself while one runs | True there: the plugin would act in the test, on a copy that is thrown away. False here: changes wait until the test is over |
| Studio loads the plugin again when its file changes | It does not: the old one goes on, and says that Studio has to be restarted when the versions differ |
| `Unloading` comes before that | The old connection ends when Studio throws the script away. The program sees 15 seconds of silence |
| `require("./name")` finds the module beside the script, as in the reference | The plugin does not start, and the Output window has the error |
| `settings().Studio.Theme:GetColor` gives the colors | The window is black on white |
