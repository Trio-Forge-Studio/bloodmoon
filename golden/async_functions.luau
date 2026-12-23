-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Declarations, which are variables once wrapped.
local first = TS.async(function(n)
	local x = TS.await(get(n))
	return x + 1
end)
local nothing = TS.async(function() end)
local typed = TS.async(function(a, b, ...)
	if b == nil then
		b = 1
	end
	local rest = { ... }
	return `{a}{b}{#rest}`
end)
local again
again = TS.async(function(n)
	if n > 0 then
		TS.await(again(n - 1))
	end
end)
do
	local early
	early()
	early = TS.async(function()
		TS.await(get(1))
	end)
end
-- Expressions.
local arrow = TS.async(function(x)
	return x
end)
local bare = TS.async(function(x)
	return x * 2
end)
local block = TS.async(function()
	return TS.await(arrow("a"))
end)
local expr = TS.async(function(n)
	return n
end)
local generic = TS.async(function(x)
	return x
end)
local settled = TS.async(function()
	return get(1)
end)
-- Methods.
local o = {
	m = TS.async(function(self, x)
		return x
	end),
	f = TS.async(function(x)
		return x
	end),
	b = TS.async(function(self, y)
		return y
	end),
	["c d"] = TS.async(function(self) end),
	async = 1,
	n = 1,
}
local _object = table.clone({
	a = 1,
})
setmetatable(_object, nil)
_object.late = TS.async(function(self)
	return 1
end)
local spread = _object
local loader = {
	load = TS.async(function(self, id)
		return #id
	end),
	save = TS.async(function(id)
		print(id)
	end),
}
-- `await` where an expression may stand, in order.
local positions = TS.async(function(p)
	local i = 0
	local _exp = TS.await(get(1))
	local _original = i
	i += 1
	print(_exp, _original, TS.await(get(i)))
	local _exp_1 = { TS.await(get(1)), TS.await(get(2)) }
	local _object_1 = {
		a = TS.await(get(3)),
	}
	local _left = "b"
	local _original_1 = i
	i += 1
	_object_1[_left] = _original_1
	print(_exp_1, _object_1)
	local sum = 1 + (TS.await(get(2))) * (TS.await(get(3)))
	local _exp_2 = TS.await(get(1))
	local _original_2 = i
	i += 1
	local text = `{_exp_2} and {_original_2}`
	local member = (TS.await(p)).a
	local element = (TS.await(p)).list[TS.await(get(0)) + 1]
	table.insert((TS.await(p)).list, "a")
	local called = (TS.await(p)).f(TS.await(get(1)))
	local picked = if (TS.await(get(1))) > 1 then TS.await(get(2)) else TS.await(get(3))
	local both = (TS.await(get(1))) > 1 and (TS.await(get(2))) > 2
	local _condition = (TS.await(maybe))
	if _condition == nil then
		_condition = "none"
	end
	local other = _condition
	local _value = TS.await(get(1))
	if _value ~= 0 and _value == _value and _value then
		print("some")
	end
	while (TS.await(get(1))) > 1 do
		i += 1
	end
	for _, x in { TS.await(get(1)) } do
		print(x)
	end
	do
		local j = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				j += 1
			else
				_shouldIncrement = true
			end
			if not (j < (TS.await(get(3)))) then
				break
			end
			TS.await(get(j))
		end
	end
	local _exp_3 = TS.await(get(1))
	repeat
		local _caseValue = TS.await(get(2))
		if _exp_3 == _caseValue then
			print("two")
			break
		end
	until true
	i = TS.await(get(1))
	i += TS.await(get(1))
	local _binding = TS.await(p)
	local a = _binding.a
	local list = _binding.list
	TS.await(TS.await(get(1)))
	TS.await(get(1))
	TS.await(get(2))
	use(use(TS.await(get(1))), unpack({ TS.await(get(2)) }))
	print(sum, text, member, element, called, picked, both, other, a, list)
	return TS.await(p)
end)
-- Contexts reach through the promise.
local contextual = TS.async(function()
	return {
		kind = "a",
		f = function(n)
			return n + 1
		end,
	}
end)
local nested = TS.async(function()
	return TS.async(function()
		return 1
	end)
end)
local outer = TS.async(function()
	local inner = function()
		return 1
	end
	return inner()
end)
print(nothing, typed, bare, block, expr, generic, settled, o, spread, loader, positions, contextual, nested, outer, TS.Promise)
return {
	first = first,
}
