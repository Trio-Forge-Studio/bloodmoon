--!strict
-- The values of properties: reading them from the model of a packet, comparing them with the place, and setting them.
local types = require("./types")

type Studio = types.Studio
type Given = types.Given
type Ours = types.Ours

local values = {}

-- The values of the nodes that have any, by id, and why there are none if the model could not be read.
function values.open(studio: Studio, packet: types.Packet): ({ [string]: Given }, string?)
	local model = packet.model
	if not model then
		return {}, nil
	end
	local read, instances = pcall(studio.open_model, model)
	if not read then
		return {}, tostring(instances)
	end
	local given: { [string]: Given } = {}
	local ids = {}
	for _, node in packet.nodes do
		if #node.set > 0 then
			table.insert(ids, node.id)
		end
	end
	for _, instance in instances do
		local loose = {}
		local folder = instance:FindFirstChild("Values")
		if folder then
			loose = folder:GetAttributes()
			folder.Parent = nil
		end
		given[instance.Name] = { instance = instance, loose = loose }
	end
	-- Should Studio not keep the names, it may still have kept the order.
	if ids[1] and not given[ids[1]] and #ids == #instances then
		for i, id in ids do
			given[id] = given[instances[i].Name]
		end
	end
	return given, nil
end

-- What a script gets for a property, and whether it may ask.
function values.get(instance: Instance, name: string): (boolean, any)
	return pcall(function()
		return (instance :: any)[name]
	end)
end


local function same(a: any, b: any): boolean
	return a == b or (a ~= a and b ~= b)
end

-- The value for the property `name`, which has `current` now, and whether there is one. An attribute holds an enum as a
-- number, a `Content` as a string, and a number in 64 bits where most properties have 32.
local function wanted(studio: Studio, given: Given, name: string, current: any): (boolean, any)
	local value = given.loose[name]
	if value == nil then
		return values.get(given.instance, name)
	end
	local kind = typeof(current)
	if kind == "EnumItem" and type(value) == "number" then
		return true, current.EnumType:FromValue(value) or value
	elseif kind == "Content" and type(value) == "string" then
		return true, studio.content(value)
	elseif kind == "number" and type(value) == "number" and string.pack("<f", value) == string.pack("<f", current) then
		return true, current
	end
	return true, value
end

-- The names in `new` that `now` has another value for, and those of `before` that `new` does not have any more.
local function is_other(now: { [string]: any }, new: { [string]: any }, before: { [string]: any }): boolean
	for name, value in new do
		if not same(now[name], value) then
			return true
		end
	end
	for name in before do
		if new[name] == nil and now[name] ~= nil then
			return true
		end
	end
	return false
end

local function tags_of(instance: Instance): { [string]: any }
	local tags = {}
	for _, tag in instance:GetTags() do
		tags[tag] = true
	end
	return tags
end

-- The names of these that the place has another value for. What cannot be read counts as `unknown`.
function values.different(studio: Studio, at: Instance, given: Given, names: { string }, ours: Ours?, unknown: boolean): { string }
	local list = {}
	for _, name in names do
		local is_different
		if name == "Attributes" then
			is_different = is_other(at:GetAttributes(), given.instance:GetAttributes(), if ours then ours.attributes else {})
		elseif name == "Tags" then
			is_different = is_other(tags_of(at), tags_of(given.instance), if ours then ours.tags else {})
		else
			local can_read, current = values.get(at, name)
			local is_there, value = wanted(studio, given, name, current)
			is_different = if can_read and is_there then not same(current, value) else unknown
		end
		if is_different then
			table.insert(list, name)
		end
	end
	return list
end

local function set_attributes(at: Instance, new: { [string]: any }, before: { [string]: any })
	for name, value in new do
		if not same(at:GetAttribute(name), value) then
			at:SetAttribute(name, value)
		end
	end
	for name in before do
		if new[name] == nil then
			at:SetAttribute(name, nil)
		end
	end
end

local function set_tags(at: Instance, new: { [string]: any }, before: { [string]: any })
	for tag in new do
		if not at:HasTag(tag) then
			at:AddTag(tag)
		end
	end
	for tag in before do
		if not new[tag] then
			at:RemoveTag(tag)
		end
	end
end

-- Notes that `at` has these from us.
function values.note(given: Given, names: { string }, ours: Ours)
	for _, name in names do
		if name == "Attributes" then
			ours.attributes = given.instance:GetAttributes()
		elseif name == "Tags" then
			ours.tags = tags_of(given.instance)
		else
			ours.given[name] = true
		end
	end
end

-- Gives `at` the value of the property `name`. Answers why not, if it could not.
function values.set(studio: Studio, at: Instance, given: Given, name: string, ours: Ours): string?
	local done, why = pcall(function()
		if name == "Attributes" then
			set_attributes(at, given.instance:GetAttributes(), ours.attributes)
		elseif name == "Tags" then
			set_tags(at, tags_of(given.instance), ours.tags)
		else
			local can_read, current = values.get(at, name)
			local is_there, value = wanted(studio, given, name, if can_read then current else nil)
			if not is_there then
				error("no script can read it", 0)
			end
			(at :: any)[name] = value
		end
	end)
	return if done then nil else tostring(why)
end

-- Gives `at` what its class gives the property `name`. Answers why not, if it could not.
function values.clear(studio: Studio, at: Instance, name: string, ours: Ours): string?
	local done, why = pcall(function()
		if name == "Attributes" then
			set_attributes(at, {}, ours.attributes)
			ours.attributes = {}
		elseif name == "Tags" then
			set_tags(at, {}, ours.tags)
			ours.tags = {}
		elseif not pcall(studio.reset, at, name) then
			local is_made, fresh = pcall(studio.new, at.ClassName)
			if not is_made then
				error("Studio does not tell it. Set it in the Properties window", 0)
			end
			(at :: any)[name] = (fresh :: any)[name]
		end
	end)
	ours.given[name] = nil
	return if done then nil else tostring(why)
end

return values
