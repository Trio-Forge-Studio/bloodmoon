-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method that is written out, asked for by a name that is worked out, or of one of several types.
local function lower()
	print("asked for lower")
	return "lower"
end
local function either(up)
	print("asked for either")
	return if up then "upper" else "lower"
end
local function push()
	print("asked for push")
	return "push"
end
local text = "Ab"
lower()
print("one name:", string.lower(text))
print("two names:", text[either(true)](text), text[either(false)](text))
print("in brackets:", string.upper(text))
local list = { 1 }
push()
table.insert(list, 2)
print("pushed:", #list, table.concat(list, " "))
local made = 0
local fresh = function()
	print("made")
	made += 1
	return { made }
end
local _exp = fresh()
push()
table.insert(_exp, made)
print("in order:", #_exp)
-- Each of them has it, and Luau has one way to write it.
local count = function(x)
	return #x
end
print("lists:", count({ 1, 2 }), count({ "a" }))
local some = function(x)
	local _result = x
	if _result ~= nil then
		_result = #_result
	end
	return _result
end
print("maybe:", (some()), (some({ "a" })))
local same = "size"
print("a constant:", #list)
-- No macro at all.
local own = function(x)
	return x.size()
end
print("own:", own({
	size = function()
		return 7
	end,
}), own({
	size = function()
		return 8
	end,
	push = function()
		return ""
	end,
}))
local mine = {
	size = function()
		return 9
	end,
	push = function()
		return "mine"
	end,
}
print("own, by name:", mine[push()]())
return nil
