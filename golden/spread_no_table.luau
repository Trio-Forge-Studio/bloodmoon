-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
-- What is no object has no fields to copy: `{ ...value }` of a number, a boolean or a function gives nothing.
local count = function(value)
	local fields = 0
	for key in pairs(value) do
		fields += 1
	end
	return fields
end
local function createElement(kind, props)
	return count(props or {})
end
local function known(value)
	local _object = {}
	if type(value) == "table" then
		for _k, _v in value do
			_object[_k] = _v
		end
	end
	local first = _object
	local _object_1 = {
		a = 1,
	}
	if type(value) == "table" then
		for _k, _v in value do
			_object_1[_k] = _v
		end
	end
	local later = _object_1
	local _object_2 = {}
	local _condition = value
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {
			b = 2,
		}
	end
	if type(_condition) == "table" then
		for _k, _v in _condition do
			_object_2[_k] = _v
		end
	end
	_object_2.c = 3
	local either = _object_2
	return { count(first), count(later), count(either) }
end
local function loose(held)
	local _object = {}
	local _spread = held.value
	if type(_spread) == "table" then
		for _k, _v in _spread do
			_object[_k] = _v
		end
	end
	_object.a = 1
	return count(_object)
end
-- `object` may also be a function.
local function whole(value)
	local _object = {}
	if type(value) == "table" then
		for _k, _v in value do
			_object[_k] = _v
		end
	end
	return count(_object)
end
local function attributes(value)
	local _attributes = {}
	if type(value) == "table" then
		for _k, _v in value do
			_attributes[_k] = _v
		end
	end
	local _exp = createElement("box", _attributes)
	local _attributes_1 = {
		a = 1,
	}
	if type(value) == "table" then
		for _k, _v in value do
			_attributes_1[_k] = _v
		end
	end
	return { _exp, createElement("box", _attributes_1) }
end
-- These ask what they asked before: what is no table here is false.
local function maybe(value, on)
	local _object = {}
	if value then
		for _k, _v in value do
			_object[_k] = _v
		end
	end
	local _exp = count(_object)
	local _object_1 = {
		y = 1,
	}
	local _spread = (on and value)
	if _spread then
		for _k, _v in _spread do
			_object_1[_k] = _v
		end
	end
	return { _exp, count(_object_1) }
end
return {
	known = known,
	loose = loose,
	whole = whole,
	attributes = attributes,
	maybe = maybe,
}
