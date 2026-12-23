-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A default that names what the pattern it is for declares.
local function objects(list)
	local reads = {}
	for key, _binding in list do
		local value
		if _binding == nil then
			_binding = {
				value = key,
				read = function()
					return value
				end,
			}
		end
		value = _binding.value
		local read = _binding.read
		table.insert(reads, read)
		table.insert(reads, function()
			return value
		end)
	end
	local _arg0 = function(read)
		return read()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#reads)
	for _k, _v in reads do
		_newValue[_k] = _arg0(_v, _k - 1, reads)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function nested(list)
	local out = {}
	for _, _binding in list do
		local deep
		local value = _binding.value
		if value == nil then
			value = 1
		end
		local _binding_1 = _binding.inner
		if _binding_1 == nil then
			_binding_1 = {
				deep = value,
				look = function()
					return deep + value
				end,
			}
		end
		deep = _binding_1.deep
		local look = _binding_1.look
		local _arg1 = look()
		-- ▼ Array.push ▼
		table.insert(out, deep)
		table.insert(out, _arg1)
		-- ▲ Array.push ▲
	end
	return out
end
local function lists(list)
	local out = {}
	for _, _binding in list do
		local second
		local first = _binding[1]
		local _binding_1 = _binding[2]
		if _binding_1 == nil then
			_binding_1 = { first, function()
				return second
			end }
		end
		second = _binding_1[1]
		local read = _binding_1[2]
		local _arg2 = read()
		-- ▼ Array.push ▼
		table.insert(out, first)
		table.insert(out, second)
		table.insert(out, _arg2)
		-- ▲ Array.push ▲
	end
	return out
end
local function later(list)
	local out = {}
	for _, _binding in list do
		local b
		local a = _binding.a
		if a == nil then
			a = function()
				return b
			end
		end
		b = _binding.b
		table.insert(out, a())
	end
	return out
end
return {
	objects = objects,
	nested = nested,
	lists = lists,
	later = later,
}
