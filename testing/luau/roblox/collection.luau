-- CollectionService: the tags of what is in the game.

local kind = require("./kind")
local signal = require("./signal")

-- parts: instances, clock, is_deferred(), find_tagged(): makes those of the tree that have a tag and that nobody saw yet
return function(parts: any)
	local instances = parts.instances
	local service: any = nil
	-- For each tag, those in the game that have it, in the order they came.
	local tagged: { [string]: { any } } = {}
	-- The same, to ask for one.
	local has: { [string]: { [any]: boolean? } } = {}
	local added: { [string]: any } = {}
	local removed: { [string]: any } = {}
	local collection = {}

	local function listen(signals: { [string]: any }, method: string)
		return function(_: any, tag: any): any
			kind.argument(tag, "string", 1, method)
			if not signals[tag] then
				signals[tag] = signal.new(
					tag,
					parts.clock,
					parts.is_deferred,
					nil,
					`CollectionService:{method}("{tag}")`
				)
			end
			return signals[tag]
		end
	end

	-- Called when a tag comes into the game or leaves it, with the tag or with its instance. `is_quiet` is for one that was
	-- in the place from the beginning, and of which no event tells.
	function collection.tagged(object: any, tag: string, is_in: boolean, is_quiet: boolean?)
		if not is_quiet then
			parts.find_tagged()
		end
		local list = tagged[tag] or {}
		tagged[tag] = list
		has[tag] = has[tag] or {}
		-- A handler that hears that something came, and gives it a tag, is faster than those who tell of its tags.
		if (has[tag][object] == true) == is_in then
			return
		end
		has[tag][object] = if is_in then true else nil
		if is_quiet then
			table.insert(list, object)
			return
		elseif is_in then
			table.insert(list, object)
			if #list == 1 and service then
				instances.fire(service, "TagAdded", tag)
			end
		else
			local at = table.find(list, object)
			if at then
				table.remove(list, at)
			end
			if #list == 0 and service then
				instances.fire(service, "TagRemoved", tag)
			end
		end
		local signals = if is_in then added else removed
		if signals[tag] then
			signal.fire(signals[tag], object)
		end
	end

	-- The service has the methods of instances once more, with the instance as an argument.
	local function forward(method: string)
		return function(_: any, object: any, ...: any): ...any
			kind.argument(object, "Instance", 1, method)
			return object[method](object, ...)
		end
	end

	instances.define("CollectionService", {
		methods = {
			AddTag = forward("AddTag"),
			RemoveTag = forward("RemoveTag"),
			HasTag = forward("HasTag"),
			GetTags = forward("GetTags"),
			GetTagged = function(_: any, tag: any): { any }
				kind.argument(tag, "string", 1, "GetTagged")
				parts.find_tagged()
				return table.clone(tagged[tag] or {})
			end,
			GetAllTags = function(): { string }
				parts.find_tagged()
				local all = {}
				for tag, list in tagged do
					if #list > 0 then
						table.insert(all, tag)
					end
				end
				return all
			end,
			GetInstanceAddedSignal = listen(added, "GetInstanceAddedSignal"),
			GetInstanceRemovedSignal = listen(removed, "GetInstanceRemovedSignal"),
		},
		begin = function(made: any)
			service = made
		end,
	})
	return collection
end
