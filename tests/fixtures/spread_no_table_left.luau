-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is no object and still is not told apart when it is spread, because its type says otherwise.
local count = function(value)
	local fields = 0
	for key in pairs(value) do
		fields += 1
	end
	return fields
end
local function named(value)
	local _object = table.clone(value)
	setmetatable(_object, nil)
	return count(_object)
end
-- TypeScript gives the whole the type `{ a: number }`, also where `value` is 0.
local function tested(value)
	local _condition = value
	if _condition ~= 0 and _condition == _condition and _condition ~= "" and _condition then
		_condition = {
			a = 1,
		}
	end
	local _object = table.clone(_condition)
	setmetatable(_object, nil)
	return count(_object)
end
local function first(call)
	local _object = table.clone(call)
	setmetatable(_object, nil)
	return count(_object)
end
-- In the middle the function is called.
local function between()
	local calls = 0
	local call = function()
		calls += 1
	end
	local _object = {
		a = 1,
	}
	for _k, _v in call do
		_object[_k] = _v
	end
	local made = _object
	return { count(made), calls }
end
return {
	named = named,
	tested = tested,
	first = first,
	between = between,
}
