-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _rows = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "rows")
local bag = _rows.bag
local call = _rows.call
local choose = _rows.choose
local chosen = _rows.chosen
local further = _rows.further
local names = _rows.names
local pair = _rows.pair
local reader = _rows.reader
local row = _rows.row
local first = { row() }
local second = { further() }
local third = { pair("a") }
local fourth = { reader:tell() }
local fifth = { choose(chosen) }
local _array = {}
local _length = #_array
local _array_1 = names()
table.move(_array_1, 1, #_array_1, _length + 1, _array)
local list = _array
local _array_2 = {}
local _length_1 = #_array_2
for _k, _v in bag() do
	_length_1 += 1
	_array_2[_length_1] = { _k, _v }
end
local entries = _array_2
call(function()
	return 1, 2
end)
return {
	first = first,
	second = second,
	third = third,
	fourth = fourth,
	fifth = fifth,
	list = list,
	entries = entries,
}
