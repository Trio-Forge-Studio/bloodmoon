-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Variables whose type follows what is assigned to them, assigned inside of expressions.
local v = { 1 }
do
	local _i
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		i = #v
		if not (i < 3) then
			break
		end
		table.insert(v, i)
		_i = i
	end
end
local n
n = 1
print(n < 2, n)
local s
while true do
	-- ▼ Array.pop ▼
	local _length = #v
	local _result = v[_length]
	v[_length] = nil
	-- ▲ Array.pop ▲
	s = _result
	if not (s ~= nil) then
		break
	end
	print(s)
end
local list = {}
list = { 1, 2 }
print(#list, list)
local x
local y
y = "both"
x = y
print(x, y)
local once
once = "a"
local _exp = once
once = "b"
print(_exp .. once)
local function first()
	local found
	found = v[1]
	local _condition = found
	if _condition == nil then
		_condition = found
	end
	return _condition
end
print(first())
return nil
