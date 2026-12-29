-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The rest of a list, assigned: to a variable without a type it gives one, and one that has a type
-- says what the parts are.
local function copied(list)
	local copy
	local _binding = list
	copy = table.move(_binding, 1, #_binding, 1, {})
	table.insert(copy, "end")
	return { #list, #copy, table.concat(copy, " ") }
end
local function named()
	local list
	local head
	local _binding = { "q", { "a", 1 }, { "b", 2 } }
	head = _binding[1]
	list = table.move(_binding, 2, #_binding, 1, {})
	local _arg0 = function(_param)
		local name = _param[1]
		local n = _param[2]
		return `{head}{name}{n}`
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function known()
	local handlers
	local _binding = { function(n)
		return n * 2
	end, function(n)
		return n + 1
	end }
	handlers = table.move(_binding, 1, #_binding, 1, {})
	local _arg0 = function(n, run)
		return run(n)
	end
	-- ▼ ReadonlyArray.reduce ▼
	local _result = 5
	for _i = 1, #handlers do
		_result = _arg0(_result, handlers[_i], _i - 1, handlers)
	end
	-- ▲ ReadonlyArray.reduce ▲
	return _result
end
local function inside(o)
	local kept = {
		list = {},
	}
	local _binding = o
	local _binding_1 = _binding.list
	kept.list = table.move(_binding_1, 2, #_binding_1, 1, {})
	table.insert(kept.list, "x")
	return kept.list
end
local function each(lists)
	local names
	local out = {}
	for _, _binding in lists do
		names = table.move(_binding, 2, #_binding, 1, {})
		table.insert(out, table.concat(names, "+"))
	end
	return out
end
local function counted(n)
	local parts = { "a", n, true }
	local count
	local last
	-- roblox-ts reads a field of this name, which a list of Luau lacks.
	local _binding = parts
	local _binding_1 = table.move(_binding, 2, #_binding, 1, {})
	count = _binding_1.length
	local _binding_2 = parts
	local _binding_3 = table.move(_binding_2, 2, #_binding_2, 1, {})
	last = _binding_3[2]
	return tostring(#{ count == n, last }) .. `{last}`
end
return {
	copied = copied,
	named = named,
	known = known,
	inside = inside,
	each = each,
	counted = counted,
}
