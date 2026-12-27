-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts gets wrong: members of enums. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_enums.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
show("const enum", function()
	return string.upper(Fast.Text)
end)
show("const enum, by key", function()
	return string.upper(Fast.Text)
end)
show("const enum, optional", function()
	local _result = Fast.Text
	if _result ~= nil then
		_result = string.upper(_result)
	end
	return _result
end)
show("const enum, a number", function()
	return Fast.One // 1
end)
show("in parentheses", function()
	return string.upper("abc")
end)
show("under a !", function()
	return string.upper("abc")
end)
show("in a variable", function()
	local text = "abc"
	return string.upper(text)
end)
show("bare member", function()
	local First
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		local _value = measured()
		Kind.First = _value
		_inverse[_value] = "First"
		local _value_1 = First + 1
		Kind.Second = _value_1
		_inverse[_value_1] = "Second"
	end
	return Kind.Second
end)
show("bare member that is constant", function()
	local First
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.First = 4
		_inverse[4] = "First"
		local _value = math.max(First, 1)
		Kind.Second = _value
		_inverse[_value] = "Second"
	end
	return Kind.Second
end)
show("bare member in a constant", function()
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.First = 4
		_inverse[4] = "First"
		Kind.Second = 5
		_inverse[5] = "Second"
	end
	return Kind.Second
end)
show("member by its enum", function()
	local Kind
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		local _value = measured()
		Kind.First = _value
		_inverse[_value] = "First"
		local _value_1 = Kind.First + 1
		Kind.Second = _value_1
		_inverse[_value_1] = "Second"
	end
	return Kind.Second
end)
return nil
