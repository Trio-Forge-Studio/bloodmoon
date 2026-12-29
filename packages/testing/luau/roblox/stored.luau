-- What a store keeps of a value: a copy, which has only what JSON can hold, and how many characters its JSON has. From
-- Roblox's documentation, "Serialization" and "Data limits".

local copy = require("./copy")
local json = require("./json")
local kind = require("./kind")

local stored = {}

local function name_of(value: any): string
	local found = kind.typeof(value)
	return if found == "Instance" then value.ClassName else found
end

local function size_of_text(text: string): number
	if not utf8.len(text) then
		error("a string that is not UTF-8", 0)
	end
	local size = #text + 2
	if string.find(text, '[%z\1-\31"\\]') then
		for char in string.gmatch(text, '[%z\1-\31"\\]') do
			size += if string.find(char, '["\\\b\f\n\r\t]') then 1 else 5
		end
	end
	return size
end

local function size_of_number(value: number): number
	if value % 1 == 0 and value > -1e9 and value < 1e9 then
		local size, rest = if value < 0 then 2 else 1, math.abs(value)
		while rest >= 10 do
			size += 1
			rest /= 10
		end
		return size
	elseif value ~= value or math.abs(value) == math.huge then
		-- `{"m":null,"t":"numeric","v":"inf"}`, as HttpService writes it.
		return if value == -math.huge then 35 else 34
	end
	return #json.number(value)
end

-- Roblox takes no more tables inside each other.
local DEEPEST = 400

local take: (any, { [any]: boolean }, number) -> (any, number)

local function take_table(value: any, open: { [any]: boolean }, depth: number): (any, number)
	if open[value] then
		error("a table that holds itself", 0)
	elseif depth > DEEPEST then
		error(`more than {DEEPEST} tables inside each other`, 0)
	end
	open[value] = true
	local made, size, count = {}, 2, rawlen(value)
	if count > 0 then
		-- A list keeps nothing but its list.
		size += count - 1
		for at = 1, count do
			local held, long = take(rawget(value, at), open, depth)
			made[at] = held
			size += long
		end
	else
		for key, one in next, value do
			local held, long = take(one, open, depth)
			local text = if type(key) == "string" then key else copy.key(key)
			made[text] = held
			size += size_of_text(text) + long + 2
		end
		size -= if size > 2 then 1 else 0
	end
	open[value] = nil
	return made, size
end

function take(value: any, open: { [any]: boolean }, depth: number): (any, number)
	local found = type(value)
	if found == "string" then
		return value, size_of_text(value)
	elseif found == "number" then
		return value, size_of_number(value)
	elseif found == "boolean" then
		return value, if value then 4 else 5
	elseif found == "nil" then
		return nil, 4
	elseif found == "table" and kind.typeof(value) == "table" then
		return take_table(value, open, depth + 1)
	elseif found == "buffer" then
		local size = buffer.len(value)
		local made = buffer.create(size)
		buffer.copy(made, 0, value)
		-- How Roblox counts one is not known. This is its length in base64.
		return made, 4 * math.ceil(size / 3) + 2
	end
	error(name_of(value), 0)
end

-- The copy and its size, or nil and what in it cannot be stored.
function stored.take(value: any): (any, number, string?)
	local ok, made, size = pcall(take, value, {}, 0)
	if ok then
		return made, size, nil
	end
	return nil, 0, tostring(made)
end

-- A copy of what `take` gave: a program may change what it reads.
function stored.copy(value: any): any
	if type(value) == "table" then
		local made = table.clone(value)
		for key, held in made do
			if type(held) == "table" or type(held) == "buffer" then
				made[key] = stored.copy(held)
			end
		end
		return made
	elseif type(value) == "buffer" then
		local made = buffer.create(buffer.len(value))
		buffer.copy(made, 0, value)
		return made
	end
	return value
end

return stored
