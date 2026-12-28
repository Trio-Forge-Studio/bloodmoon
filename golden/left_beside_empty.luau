-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a test leaves of an `unknown` beside a `{}`: which of the two types stays changes nothing in the Luau.
local function wide(x)
	return typeof(x)
end
local function either(v)
	local _condition = v
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {}
	end
	local first = _condition
	local _condition_1 = v
	if _condition_1 == nil then
		_condition_1 = {}
	end
	local second = _condition_1
	return { wide(first), wide(second) }
end
local function chosen(v, own)
	if v ~= 0 and v == v and v ~= "" and v then
		local x = if own then v else {}
		return wide(x)
	end
	local _result
	if own then
		_result = {}
	else
		local _condition = v
		if _condition == nil then
			_condition = {}
		end
		_result = _condition
	end
	local y = _result
	return wide(y)
end
local function listed(v)
	local _condition = v
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {}
	end
	local all = { _condition, {} }
	local count = #all
	local names = {}
	for _, x in all do
		table.insert(names, typeof(x))
	end
	local _array = { `{count}` }
	local _length = #_array
	table.move(names, 1, #names, _length + 1, _array)
	return _array
end
local function with_field(v)
	local _condition = v
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {
			a = 1,
		}
	end
	local x = _condition
	return if type(x) == "table" then "table" else wide(x)
end
local function read(v)
	local _condition = v
	if _condition == nil then
		_condition = {}
	end
	local name = _condition.name
	if name == nil then
		name = "none"
	end
	local size = _condition.size
	if size == nil then
		size = 0
	end
	return `{name} {size}`
end
local function counted(v)
	local keys = 0
	local _condition = v
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {}
	end
	for _ in pairs(_condition) do
		keys += 1
	end
	return keys
end
local function kept(v)
	local x = v
	if x == nil then
		x = {}
	end
	local _condition = v
	if _condition == nil then
		_condition = {}
	end
	local _object = table.clone(_condition)
	setmetatable(_object, nil)
	_object.size = 3
	local spread = _object
	local _condition_1 = spread.name
	if _condition_1 == nil then
		_condition_1 = "none"
	end
	return `{type(x) == "table"} {_condition_1} {spread.size}`
end
return {
	either = either,
	chosen = chosen,
	listed = listed,
	with_field = with_field,
	read = read,
	counted = counted,
	kept = kept,
}
