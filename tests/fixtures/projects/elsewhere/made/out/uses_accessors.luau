-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _shapes = TS.import(script, script.Parent, "shapes")
local viaInner = _shapes.viaInner
local mk = _shapes.mk
local acc = _shapes.acc
local clsAcc = _shapes.clsAcc
local A = TS.import(script, script.Parent, "shapes")
local b1 = viaInner
local b2 = mk()
local b3 = {}
local _object = table.clone(acc)
setmetatable(_object, nil)
local b4 = _object
local function b10()
	local _object_1 = table.clone(acc)
	setmetatable(_object_1, nil)
	_object_1.k = 1
	return _object_1
end
local b12 = {}
local b13 = {}
local b14 = {}
local b15 = acc
local _object_1 = table.clone(clsAcc)
setmetatable(_object_1, nil)
local b16 = _object_1
local b18 = (function()
	local _object_2 = table.clone(({}))
	setmetatable(_object_2, nil)
	return _object_2
end)()
local b20 = {}
return {
	b10 = b10,
	b1 = b1,
	b2 = b2,
	b3 = b3,
	b4 = b4,
	b12 = b12,
	b13 = b13,
	b14 = b14,
	b15 = b15,
	b16 = b16,
	b18 = b18,
	b20 = b20,
}
