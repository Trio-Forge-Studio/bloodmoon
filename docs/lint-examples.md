# Rules to copy

Rules that a Roblox project may want for itself, written as [rules of your own](lint.md#rules-of-your-own). None of
them is on by itself. Copy those you want into `lint.own` of `bloodmoon.json`, change them as you like, and give them a
name of your own instead of `game/`:

```jsonc
{
	"lint": {
		"own": {
			// the rules
		},
		// Those that only advise:
		"rules": { "game/no-tick": "warn" }
	}
}
```

`bloodmoon lint --test-rules` tries the examples in them. Run it after each change of a rule. The examples use
`@rbxts/types`, and some `@rbxts/services`.

We tried each on public projects, and read what it found. Where a rule can be wrong, its text says so. Only four have a
fix: `--fix` is for what is right everywhere.

## Performance

### `is-empty` and `is-not-empty`

`size()` of a `Map` or a `Set` becomes a loop over all entries in Luau, and `isEmpty()` a look at the first one. An
array and a string know their size, so the type matters here: without `types`, these rules would report every array.

```jsonc
"game/is-empty": {
	"find": "$X.size() === 0",
	"types": { "$X": "ReadonlyMap<unknown, unknown> | ReadonlySet<unknown>" },
	"fix": "$X.isEmpty()",
	"message": "size() counts every entry of $X. Use $X.isEmpty().",
	"valid": [
		"declare const list: number[]; print(list.size() === 0);",
		"declare const m: Map<Player, number>; print(m.size() === 1);",
		"declare const text: string; print(text.size() === 0);"
	],
	"invalid": [
		{
			"code": "declare const m: Map<Player, number>; print(m.size() === 0);",
			"fixed": "declare const m: Map<Player, number>; print(m.isEmpty());"
		},
		"declare const s: Set<string>; if (s.size() === 0) print(1);",
		"declare const w: ReadonlySet<Player>; print(w.size() === 0);",
		"declare const w: WeakMap<Player, number>; print(w.size() === 0);"
	]
},
"game/is-not-empty": {
	"find": "$X.size() > 0",
	"types": { "$X": "ReadonlyMap<unknown, unknown> | ReadonlySet<unknown>" },
	"fix": "!$X.isEmpty()",
	"message": "size() counts every entry of $X. Use !$X.isEmpty().",
	"valid": [
		"declare const list: number[]; print(list.size() > 0);"
	],
	"invalid": [
		{
			"code": "declare const s: Set<string>; if (s.size() > 0) print(1);",
			"fixed": "declare const s: Set<string>; if (!s.isEmpty()) print(1);"
		}
	]
}
```

### `parent-last`

Once an instance has a parent, each change of a property has its price, so the parent comes last
([Instance.new](https://create.roblox.com/docs/reference/engine/datatypes/Instance#new)). The rule only reports an
instance that something is set on. There is no fix, since the line has to go behind the last of these.

```jsonc
"game/parent-last": {
	"find": "new Instance($CLASS, $PARENT)",
	"inside": ["const $NAME = $_;", "$NAME = $_;"],
	"elsewhere": "$NAME.$_ = $_",
	"message": "Set the parent of $NAME last, after its other properties.",
	"valid": [
		"const part = new Instance(\"Part\", game.Workspace); print(part);",
		"const part = new Instance(\"Part\"); part.Name = \"Floor\"; part.Parent = game.Workspace;"
	],
	"invalid": [
		"const part = new Instance(\"Part\", game.Workspace); part.Name = \"Floor\";",
		"class Maps { folder?: Folder; start() { this.folder = new Instance(\"Folder\", game.Workspace); this.folder.Name = \"Maps\"; } }"
	]
}
```

### `tween-on-client`

The server sends the tweened property to every client in each frame, and it still looks rough there ([Improve
performance](https://create.roblox.com/docs/performance-optimization/improve)). Say in `files` where your code for the
server is. A tween that only the server needs, such as that of a value it reads itself, is reported too: silence it
with a comment.

```jsonc
"game/tween-on-client": {
	"find": "$TWEENS.Create($$$)",
	"types": { "$TWEENS": "TweenService" },
	"files": ["src/server", "**/server/**", "**/*.server.ts"],
	"message": "A tween on the server sends every step to every client, and still looks rough there. Tell the clients to play it.",
	"valid": [
		"import { TweenService } from \"@rbxts/services\"; print(TweenService.GetValue(0, Enum.EasingStyle.Quad, Enum.EasingDirection.In));"
	],
	"invalid": [
		"import { TweenService } from \"@rbxts/services\"; declare const p: Part; TweenService.Create(p, new TweenInfo(1), { Transparency: 1 }).Play();"
	]
}
```

## Remotes and data

### `no-invoke-client`

The call throws when the client leaves or has an error, and waits for ever when the client gives nothing back ([Remote
events and callbacks](https://create.roblox.com/docs/scripting/events/remote)).

```jsonc
"game/no-invoke-client": {
	"find": "$REMOTE.InvokeClient($$$)",
	"types": { "$REMOTE": "RemoteFunction" },
	"message": "When the client leaves, this throws, and when it never answers, this waits for ever. Use a RemoteEvent for each way.",
	"valid": [
		"declare const r: RemoteEvent, p: Player; r.FireClient(p);",
		"declare const r: RemoteFunction; print(r.InvokeServer());"
	],
	"invalid": [
		"declare const r: RemoteFunction, p: Player; print(r.InvokeClient(p));"
	]
}
```

### `check-remote-arguments`

roblox-ts gives these arguments the type `unknown`, since a client can send what it likes ([Roblox
API](https://roblox-ts.com/docs/api/roblox-api)). `as` takes that warning away. The rule sees the first argument after
the player, in a function written right there. For the second, copy the rule and write `($PLAYER, $_, $ARG, $$$)`.

```jsonc
"game/check-remote-arguments": {
	"find": "$ARG as $T",
	"inside": "$REMOTE.OnServerEvent.Connect(($PLAYER, $ARG, $$$) => { $$$ })",
	"message": "A client can send anything as $ARG, and `as $T` does not check it. Use typeIs($ARG, …) or a check of your own.",
	"valid": [
		"declare const r: RemoteEvent; r.OnServerEvent.Connect((player, amount) => { if (typeIs(amount, \"number\")) print(player, amount); });"
	],
	"invalid": [
		"declare const r: RemoteEvent; r.OnServerEvent.Connect((player, amount) => { const n = amount as number; print(player, n); });"
	]
}
```

### `update-async`

When two servers write the same key, the last `SetAsync` wins, and what the other wrote is lost ([Best practices for
data stores](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)). The rule cannot tell a value
that depends on the old one from one that does not. It also reports ordered data stores.

```jsonc
"game/update-async": {
	"find": "$STORE.SetAsync($$$)",
	"types": { "$STORE": "GlobalDataStore" },
	"message": "SetAsync writes over what another server saved in the meantime. Use UpdateAsync, or say in a comment why that is no matter here.",
	"valid": [
		"import { DataStoreService } from \"@rbxts/services\"; DataStoreService.GetDataStore(\"a\").UpdateAsync(\"k\", (old) => $tuple(old));"
	],
	"invalid": [
		"import { DataStoreService } from \"@rbxts/services\"; DataStoreService.GetDataStore(\"a\").SetAsync(\"k\", 1);"
	]
}
```

## Mistakes that types do not show

### `no-hidden-undefined`

`FindFirstChild` and its kin, and `GetAttribute`, give `undefined` when there is nothing
([Instance](https://create.roblox.com/docs/reference/engine/classes/Instance#FindFirstChild)). After `as Model` the
compiler no longer says so where the result is used. The rule also reports a cast whose result is checked later: that
code works, but its type is wrong, and `as Model | undefined` is right for it. There is no fix, since the right type
brings the errors that the cast was hiding. Another `!` hides the same: for it, use `"find": "$X.$FIND($$$)!"` without
`$T`.

```jsonc
"game/no-hidden-undefined": {
	"find": "$X.$FIND($$$) as $T",
	"types": { "$X": "Instance" },
	"text": { "$FIND": "^(FindFirst|GetAttribute$)", "$T": "^[^|?]*$" },
	"message": "$FIND gives undefined when there is nothing, and `as $T` hides that. Check the result, or write `as $T | undefined`.",
	"valid": [
		"const p = game.Workspace.FindFirstChild(\"Map\") as Model | undefined; print(p);",
		"const p = game.Workspace.WaitForChild(\"Map\") as Model; print(p);",
		"const p = game.Workspace.FindFirstChildOfClass(\"Camera\"); print(p);"
	],
	"invalid": [
		"const p = game.Workspace.FindFirstChild(\"Map\") as Model; print(p);",
		"const n = game.Workspace.GetAttribute(\"Round\") as number; print(n);"
	]
}
```

### `color-from-rgb`

`new Color3()` takes numbers from 0 to 1, and `Color3.fromRGB()` from 0 to 255
([Color3](https://create.roblox.com/docs/reference/engine/datatypes/Color3)). The rule asks for a `255` among three
whole numbers, so that it is sure.

```jsonc
"game/color-from-rgb": {
	"find": "new Color3($R, $G, $B)",
	"has": "255",
	"text": { "$R": "^[0-9]+$", "$G": "^[0-9]+$", "$B": "^[0-9]+$" },
	"fix": "Color3.fromRGB($R, $G, $B)",
	"message": "new Color3() takes numbers from 0 to 1. Use Color3.fromRGB($R, $G, $B).",
	"valid": [
		"print(new Color3(1, 0.5, 0));",
		"print(new Color3(200 / 255, 0, 0));",
		"print(Color3.fromRGB(255, 0, 0));"
	],
	"invalid": [
		{
			"code": "print(new Color3(255, 128, 0));",
			"fixed": "print(Color3.fromRGB(255, 128, 0));"
		}
	]
}
```

### `no-connect-in-connect`

Each time the outer event fires, there is one connection more, and the old ones go on. An event of a service never ends
by itself, unlike that of an instance that is destroyed. A connection that is kept in a variable is not reported. See
what [Improve performance](https://create.roblox.com/docs/performance-optimization/improve) says of connections.

```jsonc
"game/no-connect-in-connect": {
	"find": "$SERVICE.$EVENT.Connect($$$);",
	"types": { "$SERVICE": "Services[keyof Services]" },
	"inside": "$_.Connect($$$)",
	"message": "This connects to $SERVICE.$EVENT again each time the event around it fires, and nothing ends the ones before.",
	"valid": [
		"import { RunService } from \"@rbxts/services\"; RunService.Heartbeat.Connect(() => print(1));",
		"import { Players, RunService } from \"@rbxts/services\"; Players.PlayerAdded.Connect(() => { const c = RunService.Heartbeat.Connect(() => print(1)); task.wait(1); c.Disconnect(); });"
	],
	"invalid": [
		"import { Players, RunService } from \"@rbxts/services\"; Players.PlayerAdded.Connect(() => { RunService.Heartbeat.Connect(() => print(1)); });"
	]
}
```

### `players-already-there`

A player who joined before the connection was made gets nothing of what it does. Whether that can happen depends on when
the script starts, so this is something to check
([Players](https://create.roblox.com/docs/reference/engine/classes/Players#PlayerAdded)). The rule is quiet as soon as
the file asks for `GetPlayers()` anywhere else, also for another purpose. It speaks without need where players who are
there are reached in another way, such as a remote that goes to all clients.

```jsonc
"game/players-already-there": {
	"find": "$PLAYERS.PlayerAdded.Connect($$$)",
	"types": { "$PLAYERS": "Players" },
	"not elsewhere": "$PLAYERS.GetPlayers()",
	"message": "This may miss players who are there already. Go over $PLAYERS.GetPlayers() too.",
	"valid": [
		"import { Players } from \"@rbxts/services\"; const greet = (p: Player) => print(p); Players.PlayerAdded.Connect(greet); for (const p of Players.GetPlayers()) greet(p);"
	],
	"invalid": [
		"import { Players } from \"@rbxts/services\"; Players.PlayerAdded.Connect((p) => print(p));"
	]
}
```

### `component-outlived`

What an instance fires ends when it is destroyed. The event of a service goes on, also when the component that listens to it
is gone. The rule is for Flamework's components, and only sees a class that extends `BaseComponent` itself. It cannot
tell whether a component is ever destroyed, so this is something to check. That is rare: in 90 public projects, it
reported 8 connections in 4 of them.

```jsonc
"game/component-outlived": {
	"find": "$SERVICE.$EVENT.Connect($$$);",
	"types": { "$SERVICE": "Services[keyof Services]" },
	"inside": "class $_ extends BaseComponent { }",
	"message": "This may go on when the component is destroyed. Keep the connection, and disconnect it in destroy().",
	"valid": [
		"import { RunService } from \"@rbxts/services\"; declare class BaseComponent { destroy(): void } class Lamp extends BaseComponent { private c = RunService.Heartbeat.Connect(() => print(1)); destroy() { this.c.Disconnect(); super.destroy(); } }",
		"declare class BaseComponent<A, I> { instance: I } class Door extends BaseComponent<{}, Part> { onStart() { this.instance.Touched.Connect(() => print(1)); } }",
		"import { RunService } from \"@rbxts/services\"; class Clock { onStart() { RunService.Heartbeat.Connect(() => print(1)); } }"
	],
	"invalid": [
		"import { RunService } from \"@rbxts/services\"; declare class BaseComponent<A, I> { instance: I } class Lamp extends BaseComponent<{}, Part> { onStart() { RunService.Heartbeat.Connect(() => print(1)); } }"
	]
}
```

## What has been replaced

### `look-at`

This form of the constructor is only there for old code
([CFrame](https://create.roblox.com/docs/reference/engine/datatypes/CFrame)). There is no fix: the documentation calls
the two similar, not the same.

```jsonc
"game/look-at": {
	"find": "new CFrame($AT, $TO)",
	"types": { "$AT": "Vector3", "$TO": "Vector3" },
	"message": "Use CFrame.lookAt($AT, $TO): this form of new CFrame() is only kept for old code.",
	"valid": [
		"print(new CFrame(new Vector3(1, 2, 3)));",
		"print(CFrame.lookAt(new Vector3(), new Vector3(1, 0, 0)));"
	],
	"invalid": [
		"declare const a: BasePart, b: BasePart; print(new CFrame(a.Position, b.Position));"
	]
}
```

### `pre-render`

[RunService](https://create.roblox.com/docs/reference/engine/classes/RunService#PreRender) calls `PreRender` the
replacement for `RenderStepped`.

```jsonc
"game/pre-render": {
	"find": "$RUN.RenderStepped",
	"types": { "$RUN": "RunService" },
	"fix": "$RUN.PreRender",
	"message": "PreRender has replaced RenderStepped.",
	"valid": [
		"import { RunService } from \"@rbxts/services\"; RunService.PreRender.Connect(() => print(1));"
	],
	"invalid": [
		{
			"code": "import { RunService } from \"@rbxts/services\"; RunService.RenderStepped.Connect(() => print(1));",
			"fixed": "import { RunService } from \"@rbxts/services\"; RunService.PreRender.Connect(() => print(1));"
		}
	]
}
```

### `no-tick`

`tick()` can be off by a second, and differs between time zones and systems ([Roblox
globals](https://create.roblox.com/docs/reference/engine/globals/RobloxGlobals#tick)). There is no fix, since only you
know whether a span or a date is meant. A function of your own named `tick` is reported too.

```jsonc
"game/no-tick": {
	"find": "tick()",
	"message": "tick() differs between machines. Use os.clock() to time something, and os.time() for the date.",
	"valid": [
		"print(os.clock());",
		"print(os.time());"
	],
	"invalid": [
		"const start = tick(); print(start);"
	]
}
```

## What fell out

These sound right, but a pattern cannot tell the good code from the bad yet. They reported too much that was fine:

- **A `Map` with a `Player` as its key.** It keeps a player who left, unless something deletes the entry. A rule can ask
  that the file has no `delete` elsewhere, but not whether the map lives longer than one call.
- **A dropped connection in a class with `destroy()`.** Mostly the instance is destroyed there, which ends the
  connection. For the events of services in a component there is [a rule](#component-outlived).
- **Waiting in the constructor or `onInit` of a class of Flamework.** It holds up the start of all others. But most waits
  there are a `WaitForChild` for something that is already there.
- **A dropped result of `pcall`.** Mostly it is dropped on purpose.
