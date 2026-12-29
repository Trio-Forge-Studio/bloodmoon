-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- What a project or a package adds to the interfaces whose methods are all macros. Nobody calls the
-- methods it adds, which roblox-ts has no macro for.
local bell = TS.import(script, TS.getModule(script, "@rbxts", "bell")).bell
local function line(l)
	l:draw()
	local _exp = l:size()
	table.insert(l, 1)
	return _exp + #l + l.first()
end
local function bag(b)
	b:empty()
	b.add("a")
	-- ▼ ReadonlyMap.size ▼
	local _size = 0
	for _ in b do
		_size += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return _size + b.some("a")
end
local function text(s, set, tower)
	local _exp = s.shout()
	local _self = s
	local _result = _self.whisper
	if _result ~= nil then
		_result = _result(_self)
	end
	return { _exp, _result, set.some(), set.title, tower:ring(), #tower, tower:ringLike(), bell }
end
return {
	line = line,
	bag = bag,
	text = text,
}
