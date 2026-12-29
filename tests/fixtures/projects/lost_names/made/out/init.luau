-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _types = TS.import(script, script, "types")
local box = _types.box
local held = _types.held
local lost = _types.lost
local make = _types.make
local same = _types.same
local function names(a, b, c, d, e)
	print(a == 1, b == 1, c == 1, d == 1, e == "a")
end
local function lists(list)
	local _exp = list[1] == 1
	local _arg0 = function(x)
		return x == 1
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in list do
		if _arg0(_v, _k - 1, list) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	print(_exp, #_newValue)
	for _, item in list do
		print(item == 1)
	end
end
print(lost == 1, box.lost == 1, box.list[1] == 1, box.pair[1] == 1, box[1] == 1)
print(box:method(1) == 1, make() == 1, same(lost) == 1, #held)
local kept = lost
print(kept == 1)
return {
	names = names,
	lists = lists,
}
