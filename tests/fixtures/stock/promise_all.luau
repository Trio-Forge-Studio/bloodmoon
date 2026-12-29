-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `Promise.all` of lists in which something is no promise, and what it waits for.
local later
later = function(value, turns)
	return if turns == 0 then TS.Promise.resolve(value) else TS.Promise.resolve():andThen(function()
		return later(value, turns - 1)
	end)
end
local values = TS.async(function()
	local _binding = TS.await(TS.Promise.all({ 1, "two", true }))
	local one = _binding[1]
	local two = _binding[2]
	local three = _binding[3]
	return `{one + 1} {string.upper(two)} {not three}`
end)
local between = TS.async(function(a)
	local _binding = TS.await(TS.Promise.all({ "x", a, {
		deep = { 1, 2 },
	} }))
	local first = _binding[1]
	local second = _binding[2]
	local third = _binding[3]
	return { first, second * 2, third.deep[2] }
end)
-- The order is that of the list, not that in which they are ready.
local slow = TS.async(function()
	return TS.Promise.all({ later("a", 3), "b", later("c", 1), later("d", 0) })
end)
local absent = TS.async(function(a)
	local _binding = TS.await(TS.Promise.all({ nil, a }))
	local nothing = _binding[1]
	local found = _binding[2]
	return `{nothing == nil} {found}`
end)
local nothing = TS.async(function()
	return #(TS.await(TS.Promise.all({})))
end)
-- The list grows while its promises are waited for: the new one is not of them.
local growing = TS.async(function()
	local list = { later("a", 2), later("b", 2) }
	local all = TS.Promise.all(list)
	table.insert(list, later("c", 1))
	return all
end)
local mapped = TS.async(function(names, known)
	local _fn = TS.Promise.all
	local _arg0 = function(name)
		local _condition = known[name]
		if _condition == nil then
			_condition = later(#name, 1)
		end
		return _condition
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#names)
	for _k, _v in names do
		_newValue[_k] = _arg0(_v, _k - 1, names)
	end
	-- ▲ ReadonlyArray.map ▲
	return _fn(_newValue)
end)
local failing = TS.async(function(why)
	local _exitType, _returns = TS.try(function()
		TS.await(TS.Promise.all({ 1, if why ~= nil then TS.Promise.reject(why) else 3, later(2, 2) }))
		return TS.TRY_RETURN, table.pack("all")
	end, function(e)
		return TS.TRY_RETURN, table.pack(`caught {e}`)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
local inside = TS.async(function()
	local _binding = TS.await(TS.Promise.all({ TS.Promise.all({ 1, later(2, 1) }), { 3, 4 } }))
	local outer = _binding[1]
	local _binding_1 = _binding[2]
	local left = _binding_1[1]
	local right = _binding_1[2]
	return outer[1] + outer[2] * 10 + left * 100 + right * 1000
end)
return {
	values = values,
	between = between,
	slow = slow,
	absent = absent,
	nothing = nothing,
	growing = growing,
	mapped = mapped,
	failing = failing,
	inside = inside,
}
