-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The members that `packages/types/language/lists.d.ts` gives a list, which no project reads yet: what is used here
-- is declared as it is there.
local reads = 0
local function list()
	reads += 1
	return { 10, 20, 30 }
end
local function index(value)
	print("index", value)
	return value
end
local function written(values)
	print((values[1]), (values[3]), (values[4]), (values[#values]), (values[#values - 2]), (values[#values - 3]))
	print((values[2]), (values[1]), (values[#values]), (TS.at(values, 1e10)), (TS.at(values, -1e10)))
	local _exp = list()
	print((_exp[#_exp]), (list()[2]), reads)
end
local function asked(values, indices)
	for _, i in indices do
		print(i, (TS.at(values, i)))
	end
	print((TS.at(values, 0 / 0)), (TS.at(values, math.huge)), (TS.at(values, -math.huge)))
	local _arg0 = index(-1)
	print((TS.at(values, _arg0)))
end
local function sliced(values)
	local all = table.clone(values)
	table.insert(all, 99)
	print(table.concat(all, ","), table.concat(values, ","), all == values)
	local bounds = { -9, -3, -2, -1, 0, 1, 2, 3, 9 }
	for _, start in bounds do
		print(start, table.concat(TS.slice(values, start), ","))
		for _1, stop in bounds do
			print(start, stop, table.concat(TS.slice(values, start, stop), ","))
		end
	end
	print(table.concat(TS.slice(values, 1.5), ","), table.concat(TS.slice(values, -1.5), ","), table.concat(TS.slice(values, 0 / 0, math.huge), ","))
	print(table.concat(TS.slice(values, nil, 2), ","), table.concat(TS.slice(values, 1, nil), ","))
	local frozen = table.freeze({ 1, 2 })
	local copy = table.clone(frozen)
	table.insert(copy, 3)
	local part = TS.slice(frozen, 1)
	table.insert(part, 4)
	print(table.concat(copy, ","), table.concat(part, ","), table.concat(frozen, ","))
end
local function sizeOf(of)
	return of.length or #of
end
local function sizeOfAny(of)
	local length = of.length or #of
	return length
end
local function either(of)
	return (of.length or #of) + (of.length or #of)
end
local Queue
do
	Queue = setmetatable({}, {
		__tostring = function()
			return "Queue"
		end,
	})
	Queue.__index = Queue
	function Queue.new(...)
		local self = setmetatable({}, Queue)
		return self:constructor(...) or self
	end
	function Queue:constructor()
		self.length = 0
	end
	function Queue:add()
		self.length += 1
		return self
	end
end
local function lengths(values, empty)
	print(#values, #empty, #{ 1 }, #values)
	table.insert(values, 4)
	print(#values, #values - 1, values[#values])
	local length = #values
	print(length, sizeOf(values), sizeOf(empty), sizeOf({
		length = 7,
	}), sizeOf({
		length = 0,
	}))
	print(sizeOfAny(values), sizeOfAny({
		length = 9,
	}), either({ "a", "b" }), either({
		length = 5,
	}))
	print(Queue.new():add():add().length)
	while #values > 1 do
		values[#values] = nil
	end
	print(#values, #values == 0, #empty == 0)
	local maybe
	local _result = maybe
	if _result ~= nil then
		_result = #_result
	end
	local _result_1 = maybe
	if _result_1 ~= nil then
		_result_1 = _result_1[1]
	end
	local _result_2 = maybe
	if _result_2 ~= nil then
		_result_2 = TS.slice(_result_2, 1)
	end
	print(_result, _result_1, _result_2)
	maybe = values
	local _result_3 = maybe
	if _result_3 ~= nil then
		_result_3 = #_result_3
	end
	local _result_4 = maybe
	if _result_4 ~= nil then
		_result_4 = _result_4[1]
	end
	print(_result_3, _result_4)
end
local function searched(values)
	local odd = function(value)
		return value % 2 == 1
	end
	-- ▼ ReadonlyArray.findLast ▼
	local _result
	for _i = #values, 1, -1 do
		local _v = values[_i]
		if _v ~= nil and odd(_v, _i - 1, values) == true then
			_result = _v
			break
		end
	end
	-- ▲ ReadonlyArray.findLast ▲
	-- ▼ ReadonlyArray.findLastIndex ▼
	local _result_1 = -1
	for _i = #values, 1, -1 do
		local _v = values[_i]
		if _v ~= nil and odd(_v, _i - 1, values) == true then
			_result_1 = _i - 1
			break
		end
	end
	-- ▲ ReadonlyArray.findLastIndex ▲
	local _arg0 = function(value)
		return value > 9
	end
	-- ▼ ReadonlyArray.findLast ▼
	local _result_2
	for _i = #values, 1, -1 do
		local _v = values[_i]
		if _v ~= nil and _arg0(_v, _i - 1, values) == true then
			_result_2 = _v
			break
		end
	end
	-- ▲ ReadonlyArray.findLast ▲
	local _arg0_1 = function(value)
		return value > 9
	end
	-- ▼ ReadonlyArray.findLastIndex ▼
	local _result_3 = -1
	for _i = #values, 1, -1 do
		local _v = values[_i]
		if _v ~= nil and _arg0_1(_v, _i - 1, values) == true then
			_result_3 = _i - 1
			break
		end
	end
	-- ▲ ReadonlyArray.findLastIndex ▲
	print(_result, _result_1, _result_2, _result_3)
	local _arg0_2 = function(value, at, all)
		return at < #all - 1
	end
	-- ▼ ReadonlyArray.findLast ▼
	local _result_4
	for _i = #values, 1, -1 do
		local _v = values[_i]
		if _v ~= nil and _arg0_2(_v, _i - 1, values) == true then
			_result_4 = _v
			break
		end
	end
	-- ▲ ReadonlyArray.findLast ▲
	local _exp = { 1, 2, 3 }
	local _arg0_3 = function(value, at)
		return at == 1
	end
	-- ▼ ReadonlyArray.findLastIndex ▼
	local _result_5 = -1
	for _i = #_exp, 1, -1 do
		local _v = _exp[_i]
		if _v ~= nil and _arg0_3(_v, _i - 1, _exp) == true then
			_result_5 = _i - 1
			break
		end
	end
	-- ▲ ReadonlyArray.findLastIndex ▲
	print(_result_4, _result_5)
	for _, value in { 1, 2, 7, 9 } do
		print(value, TS.lastIndexOf(values, value))
	end
	for _, from in { -9, -2, -1, 0, 1, 1.5, -1.5, 9, 0 / 0, math.huge, -math.huge } do
		print(from, TS.lastIndexOf(values, 1, from))
	end
end
-- The function of a search that takes entries away: how many are visited is fixed at the start.
local function shrinking()
	local values = { 1, 2, 3, 4 }
	local _arg0 = function(value)
		print("seen", value)
		values[#values] = nil
		return false
	end
	-- ▼ ReadonlyArray.findLast ▼
	local _result
	for _i = #values, 1, -1 do
		local _v = values[_i]
		if _v ~= nil and _arg0(_v, _i - 1, values) == true then
			_result = _v
			break
		end
	end
	-- ▲ ReadonlyArray.findLast ▲
	print(_result, table.concat(values, ","))
end
local function copied(values)
	local before = table.concat(values, ",")
	local _exp = table.concat(TS.toReversed(values), ",")
	-- ▼ ReadonlyArray.toSorted ▼
	local _result = table.clone(values)
	table.sort(_result)
	-- ▲ ReadonlyArray.toSorted ▲
	local _exp_1 = table.concat(_result, ",")
	-- ▼ ReadonlyArray.toSorted ▼
	local _result_1 = table.clone(values)
	TS.sort(_result_1, TS.before(function(a, b)
		return b - a
	end))
	-- ▲ ReadonlyArray.toSorted ▲
	print(_exp, _exp_1, table.concat(_result_1, ","))
	print(table.concat(TS.toSpliced(values, 1), ","), table.concat(TS.toSpliced(values, -1, 1), ","), table.concat(TS.toSpliced(values, 1, 0, 7, 8), ","))
	print(table.concat(TS.toSpliced(values, 0, 99), ","), table.concat(TS.toSpliced(values, 1, -1, 5), ","), table.concat(values, ",") == before)
	local frozen = table.freeze({ 3, 1, 2 })
	-- ▼ ReadonlyArray.toSorted ▼
	local _result_2 = table.clone(frozen)
	table.sort(_result_2)
	-- ▲ ReadonlyArray.toSorted ▲
	local sorted = _result_2
	table.insert(sorted, 4)
	local reversed = TS.toReversed(frozen)
	table.insert(reversed, 0)
	local spliced = TS.toSpliced(frozen, 0, 1)
	table.insert(spliced, 9)
	print(table.concat(sorted, ","), table.concat(reversed, ","), table.concat(spliced, ","), table.concat(TS.with(frozen, 0, 5), ","), table.concat(frozen, ","))
	for _, at in { 0, 2, -1, -3, 1.5, -0.5, 0 / 0 } do
		print(at, table.concat(TS.with(frozen, at, 8), ","))
	end
end
local function changed()
	local of = function()
		return { 1, 2, 3, 4, 5 }
	end
	for _, _binding in { { 1, 1 }, { -1, 1 }, { 0, 99 }, { 2, 0 }, { 9, 1 }, { -9, 2 }, { 1, -1 }, { 1.5, 1.5 } } do
		local start = _binding[1]
		local count = _binding[2]
		local values = of()
		local taken = TS.splice(values, start, count)
		print(start, count, table.concat(taken, ","), table.concat(values, ","))
		local more = of()
		print(table.concat(TS.splice(more, start, count, 6), ","), table.concat(more, ","))
		local longer = of()
		print(table.concat(TS.splice(longer, start, count, 6, 7, 8), ","), table.concat(longer, ","))
	end
	for _, start in { 0, 1, -2, 5, 9 } do
		local values = of()
		print(start, table.concat(TS.splice(values, start), ","), table.concat(values, ","))
	end
	local turned = of()
	print(TS.reverse(turned) == turned, table.concat(turned, ","), table.concat(TS.reverse(turned), ","), table.concat(TS.reverse({ 1, 2 }), ","))
	local empty = {}
	print(#TS.reverse(empty), #TS.splice(empty, 0), #TS.toReversed(empty))
	print(table.concat(TS.fill(of(), 0), ","), table.concat(TS.fill(of(), 0, 2), ","), table.concat(TS.fill(of(), 0, -2), ","), table.concat(TS.fill(of(), 0, 1, -1), ","), table.concat(TS.fill(of(), 0, 3, 1), ","))
end
local function ordered(values)
	local by = function(a, b)
		return (a % 10) - (b % 10)
	end
	-- ▼ ReadonlyArray.toSorted ▼
	local _result = table.clone(values)
	TS.sort(_result, TS.before(by))
	-- ▲ ReadonlyArray.toSorted ▲
	print(table.concat(_result, ","))
	TS.sort(values, TS.before(by))
	print(table.concat(values, ","), table.concat(values, ","))
	-- ▼ ReadonlyArray.toSorted ▼
	local _result_1 = table.clone(values)
	TS.sort(_result_1, function(a, b)
		return a > b
	end)
	-- ▲ ReadonlyArray.toSorted ▲
	print(table.concat(_result_1, ","))
end
local function names(pets)
	local _arg0 = function(pet)
		return pet.name
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#pets)
	for _k, _v in pets do
		_newValue[_k] = _arg0(_v, _k - 1, pets)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, ",")
end
local function count(of)
	if of == 0 then
		return {}
	end
	if of == 1 then
		return 1
	end
	return { of, of }
end
local function joined(values, mixed)
	local _arg0 = { 3, 4 }
	local _arg2 = {}
	local _arg3 = { 6 }
	-- ▼ ReadonlyArray.concat ▼
	local _result = table.clone(values)
	table.move(_arg0, 1, #_arg0, #_result + 1, _result)
	table.insert(_result, 5)
	table.move(_arg2, 1, #_arg2, #_result + 1, _result)
	table.move(_arg3, 1, #_arg3, #_result + 1, _result)
	-- ▲ ReadonlyArray.concat ▲
	local _exp = table.concat(_result, ",")
	local _result_1 = table.clone(values)
	local _exp_1 = table.concat(_result_1, ",")
	-- ▼ ReadonlyArray.concat ▼
	local _result_2 = table.clone(values)
	table.move(values, 1, #values, #_result_2 + 1, _result_2)
	-- ▲ ReadonlyArray.concat ▲
	print(_exp, _exp_1, table.concat(_result_2, ","), table.concat(values, ","))
	local _arg0_1 = count(0)
	local _arg1 = count(1)
	local _arg2_1 = count(2)
	-- ▼ ReadonlyArray.concat ▼
	local _result_3 = table.clone({ 0 })
	if type(_arg0_1) == "table" then
		table.move(_arg0_1, 1, #_arg0_1, #_result_3 + 1, _result_3)
	else
		table.insert(_result_3, _arg0_1)
	end
	if type(_arg1) == "table" then
		table.move(_arg1, 1, #_arg1, #_result_3 + 1, _result_3)
	else
		table.insert(_result_3, _arg1)
	end
	if type(_arg2_1) == "table" then
		table.move(_arg2_1, 1, #_arg2_1, #_result_3 + 1, _result_3)
	else
		table.insert(_result_3, _arg2_1)
	end
	-- ▲ ReadonlyArray.concat ▲
	print(table.concat(_result_3, ","))
	local pet = {
		name = "Rex",
	}
	local pets = { {
		name = "Tom",
	} }
	-- ▼ ReadonlyArray.concat ▼
	local _result_4 = table.clone(pets)
	table.insert(_result_4, pet)
	-- ▲ ReadonlyArray.concat ▲
	local _exp_2 = names(_result_4)
	local _arg0_2 = { pet, pet }
	local _arg1_1 = {}
	-- ▼ ReadonlyArray.concat ▼
	local _result_5 = table.clone(pets)
	table.move(_arg0_2, 1, #_arg0_2, #_result_5 + 1, _result_5)
	table.move(_arg1_1, 1, #_arg1_1, #_result_5 + 1, _result_5)
	-- ▲ ReadonlyArray.concat ▲
	print(_exp_2, names(_result_5), names(pets))
	-- ▼ ReadonlyArray.flat ▼
	local _result_6 = {}
	for __, _v in mixed do
		if type(_v) == "table" then
			table.move(_v, 1, #_v, #_result_6 + 1, _result_6)
		else
			table.insert(_result_6, _v)
		end
	end
	-- ▲ ReadonlyArray.flat ▲
	print(table.concat(_result_6, ","), #mixed)
	-- ▼ ReadonlyArray.flat ▼
	local _result_7 = {}
	for __, _v in { { 1, 2 }, { 3 }, {} } do
		table.move(_v, 1, #_v, #_result_7 + 1, _result_7)
	end
	-- ▲ ReadonlyArray.flat ▲
	local _exp_3 = table.concat(_result_7, ",")
	local _exp_4 = table.concat(table.clone({ 1, 2 }), ",")
	-- ▼ ReadonlyArray.flat ▼
	local _result_8 = {}
	for __, _v in { { { 1 }, { 2 } }, { { 3 } } } do
		table.move(_v, 1, #_v, #_result_8 + 1, _result_8)
	end
	-- ▲ ReadonlyArray.flat ▲
	print(_exp_3, _exp_4, #_result_8)
	local frozen = table.freeze({ 1, 2 })
	local flat = table.clone(frozen)
	table.insert(flat, 3)
	local _exp_5 = table.concat(flat, ",")
	-- ▼ ReadonlyArray.concat ▼
	local _result_9 = table.clone(frozen)
	table.insert(_result_9, 3)
	-- ▲ ReadonlyArray.concat ▲
	print(_exp_5, table.concat(_result_9, ","), table.concat(frozen, ","))
	local words = { "a" }
	local word = "b"
	local nested = { "c", { "d", word } }
	local _arg1_2 = { word }
	-- ▼ ReadonlyArray.concat ▼
	local _result_10 = table.clone(words)
	table.insert(_result_10, word)
	table.move(_arg1_2, 1, #_arg1_2, #_result_10 + 1, _result_10)
	-- ▲ ReadonlyArray.concat ▲
	local _exp_6 = table.concat(_result_10, ",")
	-- ▼ ReadonlyArray.flat ▼
	local _result_11 = {}
	for __, _v in nested do
		if type(_v) == "table" then
			table.move(_v, 1, #_v, #_result_11 + 1, _result_11)
		else
			table.insert(_result_11, _v)
		end
	end
	-- ▲ ReadonlyArray.flat ▲
	local _exp_7 = table.concat(_result_11, ",")
	local _arg0_3 = function()
		return word
	end
	-- ▼ ReadonlyArray.flatMap ▼
	local _result_12 = {}
	for _i = 1, #words do
		local _v = words[_i]
		if _v ~= nil then
			table.insert(_result_12, (_arg0_3(_v, _i - 1, words)))
		end
	end
	-- ▲ ReadonlyArray.flatMap ▲
	print(_exp_6, _exp_7, table.concat(_result_12, ","))
end
local function opened(values)
	local _arg0 = function(value)
		return count(value)
	end
	-- ▼ ReadonlyArray.flatMap ▼
	local _result = {}
	for _i = 1, #values do
		local _v = values[_i]
		if _v ~= nil then
			local _result_1 = _arg0(_v, _i - 1, values)
			if type(_result_1) == "table" then
				table.move(_result_1, 1, #_result_1, #_result + 1, _result)
			else
				table.insert(_result, _result_1)
			end
		end
	end
	-- ▲ ReadonlyArray.flatMap ▲
	print(table.concat(_result, ","))
	local _arg0_1 = function(value)
		return { value, value + 1 }
	end
	-- ▼ ReadonlyArray.flatMap ▼
	local _result_1 = {}
	for _i = 1, #values do
		local _v = values[_i]
		if _v ~= nil then
			local _result_2 = _arg0_1(_v, _i - 1, values)
			table.move(_result_2, 1, #_result_2, #_result_1 + 1, _result_1)
		end
	end
	-- ▲ ReadonlyArray.flatMap ▲
	local _exp = table.concat(_result_1, ",")
	local _arg0_2 = function(value, at)
		return value * 10 + at
	end
	-- ▼ ReadonlyArray.flatMap ▼
	local _result_2 = {}
	for _i = 1, #values do
		local _v = values[_i]
		if _v ~= nil then
			table.insert(_result_2, (_arg0_2(_v, _i - 1, values)))
		end
	end
	-- ▲ ReadonlyArray.flatMap ▲
	print(_exp, table.concat(_result_2, ","))
	local _arg0_3 = function(value, at, all)
		return if at == 0 then TS.toReversed(all) else {}
	end
	-- ▼ ReadonlyArray.flatMap ▼
	local _result_3 = {}
	for _i = 1, #values do
		local _v = values[_i]
		if _v ~= nil then
			local _result_4 = _arg0_3(_v, _i - 1, values)
			table.move(_result_4, 1, #_result_4, #_result_3 + 1, _result_3)
		end
	end
	-- ▲ ReadonlyArray.flatMap ▲
	print(table.concat(_result_3, ","))
	local grows = { 1, 2, 3 }
	local _arg0_4 = function(value)
		table.insert(grows, value)
		return { value }
	end
	-- ▼ ReadonlyArray.flatMap ▼
	local _result_4 = {}
	for _i = 1, #grows do
		local _v = grows[_i]
		if _v ~= nil then
			local _result_5 = _arg0_4(_v, _i - 1, grows)
			table.move(_result_5, 1, #_result_5, #_result_4 + 1, _result_4)
		end
	end
	-- ▲ ReadonlyArray.flatMap ▲
	print(table.concat(_result_4, ","), table.concat(grows, ","))
end
local function numbered(values)
	local _exp = values
	for _i = 1, math.huge do
		local _v = _exp[_i]
		if _v == nil then
			break
		end
		local index = _i - 1
		local value = _v
		print(index, value)
	end
	local _exp_1 = values
	for _i = 1, math.huge do
		local _v = _exp_1[_i]
		if _v == nil then
			break
		end
		local _ = _i - 1
		local value = _v
		print(value)
	end
	local _exp_2 = values
	for _i = 1, math.huge do
		local _v = _exp_2[_i]
		if _v == nil then
			break
		end
		local index = _i - 1
		print(index)
	end
	local _exp_3 = values
	for _i = 1, math.huge do
		local _v = _exp_3[_i]
		if _v == nil then
			break
		end
		local pair = { _i - 1, _v }
		print(pair[1], pair[2])
	end
	local at = 0
	local held = 0
	local _exp_4 = values
	for _i = 1, math.huge do
		local _v = _exp_4[_i]
		if _v == nil then
			break
		end
		local _binding = _i - 1
		local _binding_1 = _v
		at = _binding
		held = _binding_1
	end
	print(at, held)
	local _array = {}
	local _length = #_array
	for _k, _v in values do
		_length += 1
		_array[_length] = { _k - 1, _v }
	end
	local all = _array
	local _exp_5 = #all
	local _arg0 = function(pair)
		return `{pair[1]}:{pair[2]}`
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#all)
	for _k, _v in all do
		_newValue[_k] = _arg0(_v, _k - 1, all)
	end
	-- ▲ ReadonlyArray.map ▲
	print(_exp_5, table.concat(_newValue, ","))
	local _array_1 = { 0 }
	local _length_1 = #_array_1
	for _k, _v in { 1 } do
		_length_1 += 1
		_array_1[_length_1] = { _k - 1, _v }
	end
	_array_1[_length_1 + 1] = 2
	print(#_array_1)
	-- What is added while the loop runs is seen, and another list given to the variable is not.
	local grown = { 1, 2 }
	local first = grown
	local _exp_6 = grown
	for _i = 1, math.huge do
		local _v = _exp_6[_i]
		if _v == nil then
			break
		end
		local index = _i - 1
		local value = _v
		if index < 3 then
			table.insert(grown, value + 10)
		end
		if index == 1 then
			grown = {}
		end
		print(index, value)
	end
	print(table.concat(first, ","), #grown)
	local shrunk = { 1, 2, 3, 4 }
	local _exp_7 = shrunk
	for _i = 1, math.huge do
		local _v = _exp_7[_i]
		if _v == nil then
			break
		end
		local index = _i - 1
		local value = _v
		shrunk[#shrunk] = nil
		print(index, value)
	end
	local kept = {}
	local _exp_8 = values
	for _i = 1, math.huge do
		local _v = _exp_8[_i]
		if _v == nil then
			break
		end
		local index = _i - 1
		local value = _v
		if value % 2 == 0 then
			continue
		end
		table.insert(kept, function()
			return index * 100 + value
		end)
	end
	local _arg0_1 = function(run)
		return run()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#kept)
	for _k, _v in kept do
		_newValue_1[_k] = _arg0_1(_v, _k - 1, kept)
	end
	-- ▲ ReadonlyArray.map ▲
	print(table.concat(_newValue_1, ","))
end
local function counting(to)
	return TS.generator(function()
		do
			local i = 1
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					i += 1
				else
					_shouldIncrement = true
				end
				if not (i <= to) then
					break
				end
				print("give", i)
				coroutine.yield(i)
			end
		end
	end)
end
local function made(values)
	local copy = table.clone(values)
	table.insert(copy, 1)
	print(table.concat(copy, ","), table.concat(values, ","), copy == values)
	local _exp = values
	local _arg = function(value, at)
		return value * 10 + at
	end
	local _result = table.create(#_exp)
	for _k, _v in _exp do
		_result[_k] = _arg(_v, _k - 1)
	end
	print(table.concat(_result, ","), table.concat(values, ","))
	local _result_1 = {}
	local _length = 0
	for _char in string.gmatch("abc", utf8.charpattern) do
		_length += 1
		_result_1[_length] = _char
	end
	local _exp_1 = table.concat(_result_1, "|")
	local _result_2 = {}
	local _length_1 = 0
	for _char in string.gmatch("", utf8.charpattern) do
		_length_1 += 1
		_result_2[_length_1] = _char
	end
	print(_exp_1, #_result_2)
	local _set = {}
	for _, _v in values do
		_set[_v] = true
	end
	local _result_3 = {}
	local _length_2 = 0
	for _v in _set do
		_length_2 += 1
		_result_3[_length_2] = _v
	end
	-- ▼ ReadonlyArray.toSorted ▼
	local _result_4 = table.clone(_result_3)
	table.sort(_result_4)
	-- ▲ ReadonlyArray.toSorted ▲
	local _exp_2 = table.concat(_result_4, ",")
	local _exp_3 = {
		[3] = true,
	}
	local _arg_1 = function(value, at)
		return value + at
	end
	local _result_5 = {}
	local _length_3 = 0
	for _v in _exp_3 do
		_length_3 += 1
		_result_5[_length_3] = _arg_1(_v, _length_3 - 1)
	end
	print(_exp_2, table.concat(_result_5, ","))
	local _result_6 = {}
	local _length_4 = 0
	for _result_7 in counting(3).next do
		if _result_7.done then
			break
		end
		_length_4 += 1
		_result_6[_length_4] = _result_7.value
	end
	print(table.concat(_result_6, ","))
	local _exp_4 = counting(3)
	local _arg_2 = function(value, at)
		print("take", value, at)
		return value * 2
	end
	local _result_7 = {}
	local _length_5 = 0
	for _result_8 in _exp_4.next do
		if _result_8.done then
			break
		end
		_length_5 += 1
		_result_7[_length_5] = _arg_2(_result_8.value, _length_5 - 1)
	end
	print(table.concat(_result_7, ","))
	local _result_8 = {}
	local _length_6 = 0
	for _k, _v in values do
		_length_6 += 1
		_result_8[_length_6] = { _k - 1, _v }
	end
	local _arg0 = function(pair)
		return `{pair[1]}:{pair[2]}`
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_result_8)
	for _k, _v in _result_8 do
		_newValue[_k] = _arg0(_v, _k - 1, _result_8)
	end
	-- ▲ ReadonlyArray.map ▲
	print(table.concat(_newValue, ","))
end
return {
	written = written,
	asked = asked,
	sliced = sliced,
	lengths = lengths,
	searched = searched,
	shrinking = shrinking,
	copied = copied,
	changed = changed,
	ordered = ordered,
	joined = joined,
	opened = opened,
	numbered = numbered,
	made = made,
}
