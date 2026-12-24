-- `game`: the services, and the tree of the project under them.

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
}

-- Services whose name is not that of their class.
local NAMES: { [string]: string } = {
	RunService = "Run Service",
}

export type Node = { name: string, class: string, children: { Node }?, source: any? }

-- parts: classes, instances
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
			error(text, 3)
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
		},
		get = {
			Workspace = function(): any
				return services.Workspace
			end,
		},
	})

	-- Roblox's own scripts only. Libraries that Roblox wrote, as React, try them and look at the error.
	local closed = {}
	for _, name in
		{ "DefineFastFlag", "DefineFastInt", "DefineFastString", "GetFastFlag", "GetFastInt", "GetFastString" }
	do
		closed[name] = function()
			error(`The current thread cannot call '{name}' (lacking capability RobloxScript)`, 2)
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

	local function fill(object: any, node: Node)
		object.Name = node.name
		if node.source ~= nil then
			instances.kept(object).source = node.source
		end
		for _, child in node.children or {} do
			local made
			if object == game and is_service(child.class) then
				made = get_service(child.class)
			else
				made = instances.create(child.class)
			end
			fill(made, child)
			if made.Parent ~= object then
				made.Parent = object
			end
		end
	end

	-- Adds a tree. One of the DataModel goes into `game`, with its services found and not made again.
	function datamodel.build(node: Node): any
		local top = if node.class == "DataModel" then game else instances.create(node.class)
		fill(top, node)
		return top
	end

	function datamodel.source_of(object: any): any
		return instances.kept(object).source
	end

	return datamodel
end
