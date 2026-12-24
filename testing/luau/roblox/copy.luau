-- What a table becomes on its way through a bindable or a remote: a copy without metatable, whose keys are text unless it
-- is a list. From Roblox's documentation, "Argument limitations".

local kind = require("./kind")

local copy = {}

local function key_text(key: any): string
	local found = kind.typeof(key)
	return if found == "number" then tostring(key) else `<{found}> ({tostring(key)})`
end

local function one(value: any, far: boolean, open: { [any]: boolean }): any
	local found = kind.typeof(value)
	if found == "function" or found == "thread" then
		-- Another computer cannot call it.
		return if far then nil else value
	elseif found == "buffer" and far then
		local size = buffer.len(value)
		local made = buffer.create(size)
		buffer.copy(made, 0, value)
		return made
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
			made[at] = one(rawget(value, at), far, open)
		end
	else
		for key, held in next, value do
			made[if type(key) == "string" then key else key_text(key)] = one(held, far, open)
		end
	end
	open[value] = nil
	return made
end

-- `far`: to another computer, as a remote does.
function copy.values(far: boolean, ...: any): ...any
	local values = table.pack(...)
	for at = 1, values.n do
		values[at] = one(values[at], far, {})
	end
	return table.unpack(values, 1, values.n)
end

return copy
