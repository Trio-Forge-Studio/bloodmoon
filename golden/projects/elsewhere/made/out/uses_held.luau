-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _shapes = TS.import(script, script.Parent, "shapes")
local held = _shapes.held
local heldType = _shapes.heldType
local _object = table.clone(held)
setmetatable(_object, nil)
local c1 = _object
local c2 = heldType
local _object_1 = table.clone(heldType)
setmetatable(_object_1, nil)
local c3 = _object_1
local _object_2 = {
	a = 1,
}
for _k, _v in held do
	_object_2[_k] = _v
end
for _k, _v in {
	r = 1,
} do
	_object_2[_k] = _v
end
local c4 = _object_2
local function c5(maybe)
	local _object_3 = {}
	local _spread = (if maybe then held else nil)
	if _spread then
		for _k, _v in _spread do
			_object_3[_k] = _v
		end
	end
	return _object_3
end
local own = {}
local c6 = own
local _object_3 = table.clone(own)
setmetatable(_object_3, nil)
local c7 = _object_3
local c8 = (function(t)
	return {
		v = {},
	}
end)("x")
local said = {}
local c9 = said
local _object_4 = table.clone(said)
setmetatable(_object_4, nil)
local c10 = _object_4
local c11 = c10.b
return {
	c5 = c5,
	c1 = c1,
	c2 = c2,
	c3 = c3,
	c4 = c4,
	c6 = c6,
	c7 = c7,
	c8 = c8,
	c9 = c9,
	c10 = c10,
	c11 = c11,
}
