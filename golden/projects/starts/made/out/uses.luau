-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _lib = TS.import(script, script.Parent, "lib")
local Left = _lib.Left
local lists = _lib.lists
local Marked = _lib.Marked
local named = _lib.named
local Params = _lib.Params
local part = _lib.part
local Right = _lib.Right
local same = _lib.same
local Values = _lib.Values
local whole = _lib.whole
local filled = _lib.filled
local _object = table.clone(Values.new())
setmetatable(_object, nil)
local a = _object
local b = lists(Values.new())
local c = same(Values.new())
local d = part(Values.new())
local e = named(Values.new())
local f = whole(Values.new())
local function g(x)
	local _object_1 = table.clone(Values.new())
	setmetatable(_object_1, nil)
	return _object_1
end
local _object_1 = table.clone(Marked.new())
setmetatable(_object_1, nil)
local h = _object_1
local i = same(Marked.new())
local j = part(Marked.new())
local _object_2 = table.clone(Params.new({}))
setmetatable(_object_2, nil)
local k = _object_2
local l = same(Params.new({}))
local m = whole(Params.new({}))
local n = lists(Params.new({}))
local _object_3 = table.clone(Left.new())
setmetatable(_object_3, nil)
for _k, _v in Right.new() do
	_object_3[_k] = _v
end
local o = _object_3
local _object_4 = table.clone(Left.new())
setmetatable(_object_4, nil)
for _k, _v in Right.new() do
	_object_4[_k] = _v
end
local p = same(_object_4)
local _object_5 = table.clone(Right.new())
setmetatable(_object_5, nil)
for _k, _v in Left.new() do
	_object_5[_k] = _v
end
local q = _object_5
local r = filled({ 1 })
local _object_6 = table.clone(filled({ 1 }))
setmetatable(_object_6, nil)
local s = _object_6
local _object_7 = table.clone(Right.new())
setmetatable(_object_7, nil)
for _k, _v in Right.new() do
	_object_7[_k] = _v
end
for _k, _v in Left.new() do
	_object_7[_k] = _v
end
for _k, _v in Right.new() do
	_object_7[_k] = _v
end
local t = _object_7
return {
	g = g,
	a = a,
	b = b,
	c = c,
	d = d,
	e = e,
	f = f,
	h = h,
	i = i,
	j = j,
	k = k,
	l = l,
	m = m,
	n = n,
	o = o,
	p = p,
	q = q,
	r = r,
	s = s,
	t = t,
}
