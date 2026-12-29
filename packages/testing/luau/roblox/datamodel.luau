-- `game`: the services, and the tree of the project under them.

local kind = require("./kind")

-- What a new place always has. Other services come when they are asked for, as in Roblox.
local ALWAYS = {
	"Workspace",
	"Players",
	"Lighting",
	"ReplicatedFirst",
	"ReplicatedStorage",
	"ServerScriptService",
	"ServerStorage",
	"StarterGui",
	"StarterPack",
	"StarterPlayer",
	"Teams",
	"SoundService",
	"CoreGui",
}

-- Services whose name is not that of their class.
local NAMES: { [string]: string } = {
	RunService = "Run Service",
}

type Way = { any }
type Index = { sources: { [any]: Way }, ids: { [number]: Way }, tagged: { Way } }
-- For each tree, the way to each source in it, to each node with an id, and to those with tags.
local indexes: { [any]: Index } = setmetatable({}, { __mode = "k" }) :: any

-- `properties` has values in full, as the class database: `{ Size = { Vector3 = { 4, 1, 2 } } }`, with `Attributes` and
-- `Tags` among them, and only what is not the default. A long text is what `text_at` of the world finds for `String`. A
-- `Ref` is the `id` of another node. `Unstored`, with the name of what it changes or "", and `Follows`
-- stand for a value that nobody here can know.
export type Node = {
	name: string,
	class: string,
	children: { Node }?,
	source: any?,
	id: number?,
	properties: { [string]: any }?,
}

-- parts: classes, instances, is_empty(class): whether this side sees nothing of what the tree has in that service
return function(parts: any)
	local classes, instances = parts.classes, parts.instances
	local datamodel = {}
	local services: { [string]: any } = {}
	local game: any

	local function get_service(name: string): any
		local found = services[name]
		if not found then
			found = instances.create(name)
			found.Name = NAMES[name] or name
			services[name] = found
			instances.place(found, game)
		end
		return found
	end

	local function is_service(name: string): boolean
		local class = classes.class(name)
		return class ~= nil and class.service
	end

	local function check_service(name: any, method: string)
		if type(name) ~= "string" then
			error(`invalid argument #1 to '{method}' (string expected, got {typeof(name)})`, 3)
		elseif not is_service(name) then
			local text = `'{name}' is not a valid Service name`
			if classes.class(name) == nil then
				text ..= "\nIf Roblox has it: bloodmoon test does not know it yet. Mock it, or run this spec in Roblox."
			end
			error(text, 0)
		end
	end

	instances.define("ServiceProvider", {
		methods = {
			GetService = function(_: any, name: any): any
				check_service(name, "GetService")
				return get_service(name)
			end,
			FindService = function(_: any, name: any): any
				check_service(name, "FindService")
				return services[name]
			end,
		},
	})
	instances.define("DataModel", {
		methods = {
			IsLoaded = function(): boolean
				return true
			end,
			-- The place never closes, so it is never called.
			BindToClose = function(_: any, run: any)
				kind.argument(run, "function", 1, "BindToClose")
			end,
		},
		get = {
			Workspace = function(): any
				return services.Workspace
			end,
			-- As in Studio, in a place that was never published.
			PlaceId = function(): number
				return 0
			end,
			GameId = function(): number
				return 0
			end,
			JobId = function(): string
				return ""
			end,
		},
	})

	-- Roblox's own scripts only. Libraries that Roblox wrote, as React, try them and look at the error.
	local closed = {}
	for _, name in
		{ "DefineFastFlag", "DefineFastInt", "DefineFastString", "GetFastFlag", "GetFastInt", "GetFastString" }
	do
		closed[name] = function()
			error(`The current thread cannot call '{name}' (lacking capability RobloxScript)`, 0)
		end
	end
	instances.define("DataModel", { methods = closed })

	game = instances.create("DataModel")
	game.Name = "Game"
	for _, name in ALWAYS do
		get_service(name)
	end
	-- It has no parent, and never gets one.
	instances.place(game, nil)

	datamodel.game = game
	datamodel.get_service = get_service

	-- What `build` was given, from the top down to the node of each source. All worlds of a run have the same tree.
	local top_node: any, top: any = nil, nil
	-- Whether all with a tag were made.
	local has_tagged = false

	-- Adds a tree. One of the DataModel goes into `game`, with its services found and not made again. Instances are made
	-- when somebody looks at them, and no event tells of them.
	function datamodel.build(node: Node): any
		top_node, has_tagged = node, false
		table.clear(instances.by_id)
		if node.class ~= "DataModel" then
			top = instances.create(node.class)
			instances.set_node(top, node)
			instances.adopt(top, node.children or {})
			return top
		end
		top = game
		instances.set_node(game, node)
		local others = {}
		for _, child in node.children or {} do
			if is_service(child.class) then
				local service = get_service(child.class)
				instances.set_node(service, child)
				if not parts.is_empty(child.class) then
					instances.adopt(service, child.children or {})
				end
			else
				table.insert(others, child)
			end
		end
		instances.adopt(game, others)
		return game
	end

	local function index_of_tree(): Index
		local index: Index? = indexes[top_node]
		if index then
			return index
		end
		local made: Index = { sources = {}, ids = {}, tagged = {} }
		local path = {}
		local function visit(node: Node)
			table.insert(path, node)
			if node.source ~= nil and made.sources[node.source] == nil then
				made.sources[node.source] = table.clone(path)
			end
			if node.id then
				made.ids[node.id] = table.clone(path)
			end
			if node.properties and node.properties.Tags then
				table.insert(made.tagged, table.clone(path))
			end
			for _, child in node.children or {} do
				visit(child)
			end
			table.remove(path)
		end
		if top_node then
			visit(top_node)
			indexes[top_node] = made
		end
		return made
	end

	-- The instance at the end of a way, without making the others.
	local function reach(path: Way?): any
		if not path then
			return nil
		end
		local at = top
		for level = 2, #path do
			at = instances.made_from(at, path[level])
			if at == nil then
				-- The program has moved or destroyed it.
				return nil
			end
		end
		return at
	end

	-- The instance of the tree that has this source.
	function datamodel.find_source(source: any): any
		return reach(index_of_tree().sources[source])
	end

	function datamodel.find_id(id: number): any
		return reach(index_of_tree().ids[id])
	end

	function datamodel.find_tagged()
		if not has_tagged and top_node then
			has_tagged = true
			for _, path in index_of_tree().tagged do
				reach(path)
			end
		end
	end

	function datamodel.source_of(object: any): any
		return instances.kept(object).source
	end

	return datamodel
end
