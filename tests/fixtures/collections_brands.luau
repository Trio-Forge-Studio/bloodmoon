-- Compiled with roblox-ts v3.0.0-dev-d850993
local _exp = branded:map(function(v)
	return `v{v}`
end)
local _arg0 = function(v)
	return v > 1
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#several)
for _k, _v in several do
	_newValue[_k] = _arg0(_v, _k - 1, several)
end
-- ▲ ReadonlyArray.map ▲
print(_exp, _newValue)
print(table[1], table.a, table.b, named[1], named.a)
table[2] = table.c
return nil
