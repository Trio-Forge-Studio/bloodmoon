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
}
