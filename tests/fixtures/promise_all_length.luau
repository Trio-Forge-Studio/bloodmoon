-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The length of the list that `Promise.all` gives, with `undefined` in the middle.
local hole = TS.async(function()
	local list = TS.await(TS.Promise.all({ 1, nil, TS.Promise.resolve(3) }))
	local again = TS.await(TS.Promise.all(list))
	return { #list, #again, again[3] }
end)
local holes = TS.async(function(a, b, c)
	local list = TS.await(TS.Promise.all({ a, b, c }))
	return `{#list} {list[1] == nil} {list[2] == nil} {list[3]}`
end)
local mapped = TS.async(function(numbers)
	local _arg0 = TS.async(function(n)
		return if n % 2 == 0 then n else nil
	end)
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#numbers)
	for _k, _v in numbers do
		_newValue[_k] = _arg0(_v, _k - 1, numbers)
	end
	-- ▲ ReadonlyArray.map ▲
	local even = _newValue
	local list = TS.await(TS.Promise.all(even))
	return `{#list} {list[2]} {list[3] == nil} {list[4]}`
end)
return {
	hole = hole,
	holes = holes,
	mapped = mapped,
}
