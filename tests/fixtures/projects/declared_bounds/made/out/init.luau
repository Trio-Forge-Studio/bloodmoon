-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local function copies(t, leaf)
	for _, kid in t.kids do
		print(kid:clone().name)
	end
	local _exp = t.kids
	local _arg0 = function(kid)
		return kid:clone()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	print(#_newValue, leaf:clone():clone().leaf)
	return t:clone():clone()
end
local based = function(t)
	return t:me():me().field
end
local counted = function(t)
	return t.following.following.count
end
local Keeps
do
	Keeps = setmetatable({}, {
		__tostring = function()
			return "Keeps"
		end,
	})
	Keeps.__index = Keeps
	function Keeps.new(...)
		local self = setmetatable({}, Keeps)
		return self:constructor(...) or self
	end
	function Keeps:constructor(of)
		self.of = of
	end
	function Keeps:get()
		return self.of:clone().name
	end
end
local function itself(b, s)
	print(b.text(), s.text(), b:call(), s:call(), #b.list, s.list[1], s == b)
	for _, v in s.list do
		print(v, `{b}`)
	end
	local text = s.text
	local list = s.list
	local _object = table.clone(s)
	setmetatable(_object, nil)
	print(type(s) == "table", if s then 1 else 2, not b, _object)
	return { text, list }
end
local never = function(b)
	return b.list
end
local marked = function(b, s)
	return b.mark + b.tag + s.mark + s.tag
end
local function several(p, q, s)
	return p.ping + q.pong + s.ping + s.pong + p.pong + q.ping
end
local either = function(e)
	return e.either
end
local Own
do
	Own = setmetatable({}, {
		__tostring = function()
			return "Own"
		end,
	})
	Own.__index = Own
	function Own.new(...)
		local self = setmetatable({}, Own)
		return self:constructor(...) or self
	end
	function Own:constructor()
	end
end
local made = function(s, b)
	return TS.instanceof(s, Own) or TS.instanceof(b, Own)
end
return {
	copies = copies,
	itself = itself,
	several = several,
	based = based,
	counted = counted,
	Keeps = Keeps,
	never = never,
	marked = marked,
	either = either,
	made = made,
}
