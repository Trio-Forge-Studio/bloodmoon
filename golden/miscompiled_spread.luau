-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What isn't an object gives nothing when it is spread. In Luau it stops with an error.
local tell = function(name, f)
	local ok, value = pcall(f)
	print(`{name}: {if ok then "goes on" else "stops"}`)
end
tell("number", function()
	local _condition = amount
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {}
	end
	local _object = table.clone(_condition)
	setmetatable(_object, nil)
	return _object
end)
tell("text", function()
	local _condition = label
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {}
	end
	local _object = table.clone(_condition)
	setmetatable(_object, nil)
	return _object
end)
tell("object", function()
	local _condition = held
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = {}
	end
	local _object = table.clone(_condition)
	setmetatable(_object, nil)
	return _object
end)
tell("nothing", function()
	local _object = {}
	if none then
		for _k, _v in none do
			_object[_k] = _v
		end
	end
	_object.b = 1
	return _object
end)
return nil
