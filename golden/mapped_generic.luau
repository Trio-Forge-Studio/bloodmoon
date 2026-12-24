-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Members of mapped types over type parameters: at least those of the bound.
local function f1(v, w, m)
	local x = v.foo
	local y = w.foo.value
	local z = m.foo
	local q = v.bar
	local _condition = z
	if _condition == nil then
		_condition = 0
	end
	return x + y + _condition + q
end
local function f2(v, w, m)
	local a = v.a
	local b = v.b
	local c = w.a.value
	local d = m.a
	for k, x in pairs(v) do
		print(k, x)
	end
	local _condition = d
	if _condition == nil then
		_condition = 0
	end
	local _condition_1 = b
	if _condition_1 == nil then
		_condition_1 = ""
	end
	return a + c + _condition + #_condition_1
end
local function f3(v, w, m)
	print(#v, v[1], w[1].value, #m)
	for _, x in v do
		print(x)
	end
	local first = w[1]
	return first.value
end
local function f4(v, k, o)
	return v[k] + #o[k]
end
local function f5(v, k)
	local y = v[k]
	for n, x in pairs(v) do
		print(n, x)
	end
	return y
end
local function f6(v, w)
	local _exp = v.go(#v.list)
	local _result = w.go
	if _result ~= nil then
		_result = _result(1)
	end
	local _condition = _result
	if _condition == nil then
		_condition = ""
	end
	local _result_1 = w.list
	if _result_1 ~= nil then
		_result_1 = #_result_1
	end
	local _condition_1 = _result_1
	if _condition_1 == nil then
		_condition_1 = 0
	end
	return _exp .. _condition .. tostring(_condition_1)
end
local function f7(f, ...)
	local a = { ... }
	f(unpack(a))
	print(#a, unpack(a))
end
local function g1(v, w, r, u)
	local _exp = v.a + w.a
	local _exp_1 = v.c
	local _condition = r.b
	if _condition == nil then
		_condition = ""
	end
	local _result = u.b
	if _result ~= nil then
		_result = #_result
	end
	print(_exp, _exp_1, #_condition, _result, u.c)
	local near = v
	local all = r
	return near.a + all.a
end
local function g2(o, k)
	return o[k]
end
local function g3(o, s, k)
	local v = o[k]
	return v == s[k]
end
local Store
do
	Store = setmetatable({}, {
		__tostring = function()
			return "Store"
		end,
	})
	Store.__index = Store
	function Store.new(...)
		local self = setmetatable({}, Store)
		return self:constructor(...) or self
	end
	function Store:constructor(state)
		self.state = state
	end
	function Store:bump(part)
		local _object = table.clone(self.state)
		setmetatable(_object, nil)
		for _k, _v in part do
			_object[_k] = _v
		end
		local _left = "count"
		local _exp = self.state.count
		local _condition = part.count
		if _condition == nil then
			_condition = 1
		end
		_object[_left] = _exp + _condition
		return _object
	end
	function Store:tags()
		local _exp = self.state.tags
		local _arg0 = function(t)
			return string.upper(t)
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		return table.concat(_newValue, ",")
	end
end
print(#Store.new({
	count = 1,
	tags = { "a" },
}):bump({
	tags = { "b" },
}).tags)
return {
	f1 = f1,
	f2 = f2,
	f3 = f3,
	f4 = f4,
	f5 = f5,
	f6 = f6,
	f7 = f7,
	g1 = g1,
	g2 = g2,
	g3 = g3,
	Store = Store,
}
