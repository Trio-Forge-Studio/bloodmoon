-- What a table becomes on its way through a bindable or a remote: a copy without metatable, whose keys are text unless it
-- is a list. From Roblox's documentation, "Argument limitations".

local kind = require("./kind")
local missing = require("./missing")

local copy = {}

-- A key as the text it becomes. JSON does the same.
function copy.key(key: any): string
	local found = kind.typeof(key)
	if found == "string" then
		return key
	elseif found == "number" then
		return tostring((if key < 0 then math.ceil(key) else math.floor(key)) + 0)
	elseif found == "Instance" or found == "Vector3" then
		return `<{found}> ({key})`
	elseif found == "EnumItem" then
		return `<token> ({key})`
	elseif kind.type(key) == "userdata" and found ~= "userdata" then
		missing.raise(`A {found} as a key of a table that is copied`, "how Roblox writes it as a text is not known", 0)
	end
	error("Invalid table key type used", 0)
end

-- What is in these, a client does not have.
local HIDDEN = { "ServerStorage", "ServerScriptService" }

function copy.is_hidden(object: any): boolean
	for _, class in HIDDEN do
		if object:FindFirstAncestorOfClass(class) then
			return true
		end
	end
	return false
end

-- The documentation says that these become texts, and not which.
local function key_of(key: any): string
	local found = kind.typeof(key)
	return if found == "function" or found == "userdata" then tostring(key) else copy.key(key)
end

-- How far the values go: to another thread, to another computer, or to one of a player.
export type Way = "near" | "far" | "client"

local function one(value: any, way: Way, open: { [any]: boolean }): any
	local far = way ~= "near"
	local found = kind.typeof(value)
	if found == "function" or found == "thread" then
		-- Another computer cannot call it.
		return if far then nil else value
	elseif found == "buffer" and far then
		local size = buffer.len(value)
		local made = buffer.create(size)
		buffer.copy(made, 0, value)
		return made
	elseif found == "Instance" and way == "client" and copy.is_hidden(value) then
		return nil
	elseif found ~= "table" then
		return value
	elseif open[value] then
		error("tables cannot be cyclic", 0)
	end
	open[value] = true
	local made = {}
	local count = rawlen(value)
	if count > 0 then
		-- A list keeps nothing but its list.
		for at = 1, count do
			made[at] = one(rawget(value, at), way, open)
		end
	else
		for key, held in next, value do
			made[key_of(key)] = one(held, way, open)
		end
	end
	open[value] = nil
	return made
end

function copy.values(way: Way, ...: any): ...any
	local values = table.pack(...)
	for at = 1, values.n do
		values[at] = one(values[at], way, {})
	end
	return table.unpack(values, 1, values.n)
end

-- The bytes that are in the texts and the buffers. How Roblox writes the rest is not documented.
function copy.least_size(value: any): number
	local found = kind.typeof(value)
	if found == "string" then
		return #value
	elseif found == "buffer" then
		return buffer.len(value)
	elseif found ~= "table" then
		return 0
	end
	local sum = 0
	for key, held in value do
		sum += copy.least_size(key) + copy.least_size(held)
	end
	return sum
end

return copy
