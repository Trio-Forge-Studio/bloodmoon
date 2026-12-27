--!strict
-- What the modules hand to each other. Nothing here runs.

-- All that is Studio's. `studio.luau` fills it in Studio, `tests/stand_in.luau` in Lune.
export type Studio = {
	-- The place, and what it has once by itself.
	game: Instance,
	service: (class: string) -> Instance?,
	place_id: () -> number,
	-- Has the place take part in what is published under these ids, for data stores.
	take_ids: (place: number?, game: number?) -> (),
	-- Whether this is the place that is edited, and not one of a playtest.
	is_edit: () -> boolean,

	new: (class: string) -> Instance,
	reset: (instance: Instance, property: string) -> (),
	content: (uri: string) -> any,
	-- The instances of a binary model. Yields.
	open_model: (bytes: buffer) -> { Instance },

	-- Scripts that are open in an editor, and what the person sees there.
	open_scripts: () -> { [Instance]: boolean },
	is_open: (script: Instance) -> boolean,
	seen_code: (script: Instance) -> string,
	-- Yields, for as long as the editor likes.
	change_open: (script: Instance, code: string) -> (),

	-- One step for undo, or nil when none can begin.
	begin_step: (name: string) -> string?,
	end_step: (step: string) -> (),
	-- Calls `on` with the name of each step that the person takes back.
	on_undo: (on: (name: string) -> ()) -> (),
	selected: () -> { Instance },
	select: (instances: { Instance }) -> (),

	-- What `address` answers with, or false and why not. Yields.
	ask: (address: string) -> (boolean, string),
	-- Raises when Studio has no WebSocket.
	connect: (address: string, on: Listener) -> Socket,
	decode: (json: string) -> any,
	encode: (value: any) -> string,

	recall: (key: string) -> any,
	remember: (key: string, value: any) -> (),
	-- Seconds that only go forward, and the time of day to show.
	clock: () -> number,
	time: () -> string,
	wait: (seconds: number) -> (),
	spawn: (() -> ()) -> (),
}

export type Socket = { send: (text: string) -> (), close: () -> () }

export type Listener = { opened: () -> (), message: (text: string) -> (), closed: (why: string) -> () }

-- A project that a program serves.
export type Project = {
	name: string,
	port: number,
	session: string,
	version: string,
	-- What the place is to be published as, if the project says so.
	place: number?,
	game: number?,
}

-- An instance as a packet tells of it. What `docs/studio.md` says of each field holds here; lists that are missing are empty.
export type Node = {
	id: string,
	new: boolean?,
	parent: string?,
	name: string?,
	class: string?,
	keepsUnknown: boolean?,
	source: { number }?,
	set: { string },
	cleared: { string },
	refs: { [string]: string },
}

export type Packet = {
	number: number,
	removed: { string },
	nodes: { Node },
	-- The code of a script, for one that has `source`.
	code: (node: Node) -> string,
	model: buffer?,
}

-- What a node's values are read from: its instance in the model, and those that no model can hold.
export type Given = { instance: Instance, loose: { [string]: any } }

-- An instance that we put into the place, or that the project has too. `given` are the properties it has from us.
-- One that is not in `parent` any more was moved there by the person, and is theirs.
export type Ours = {
	id: string,
	parent: Instance?,
	given: { [string]: boolean },
	attributes: { [string]: any },
	tags: { [string]: any },
}

-- What the place has of a session of the program.
export type Held = {
	session: string,
	number: number,
	of: { [string]: Instance },
	ours: { [Instance]: Ours },
}

-- What is to be done with one instance. Without `at` it is made; `anew` puts another one in its place.
export type Step = {
	node: Node,
	at: Instance?,
	anew: boolean,
	name: string?,
	code: string?,
	set: { string },
	cleared: { string },
}

export type Failure = { id: string, what: string }

return nil
