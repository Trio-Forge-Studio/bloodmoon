-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `sort` with a function keeps the order of entries of which neither comes before the other, as in JavaScript.
local entries = function(...)
	local all = { ... }
	local _arg0 = function(hp, at)
		return {
			hp = hp,
			at = at,
		}
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#all)
	for _k, _v in all do
		_newValue[_k] = _arg0(_v, _k - 1, all)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local shown = function(list)
	local _arg0 = function(e)
		return `{e.hp}{string.char(97 + (e.at % 26))}`
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, " ")
end
local byHp = function(a, b)
	return a.hp < b.hp
end
local none = {}
TS.sort(none, byHp)
print("none:", none == none, #none)
local one = entries(1)
local asked = 0
TS.sort(one, function(a, b)
	asked += 1
	return a.hp < b.hp
end)
print("one:", shown(one), asked)
local _exp = entries(2, 1)
TS.sort(_exp, byHp)
local _exp_1 = shown(_exp)
local _exp_2 = entries(1, 2)
TS.sort(_exp_2, byHp)
local _exp_3 = shown(_exp_2)
local _exp_4 = entries(1, 1)
TS.sort(_exp_4, byHp)
print("two:", _exp_1, _exp_3, shown(_exp_4))
local _exp_5 = entries(2, 1, 2)
TS.sort(_exp_5, byHp)
local _exp_6 = shown(_exp_5)
local _exp_7 = entries(1, 1, 0)
TS.sort(_exp_7, byHp)
print("three:", _exp_6, shown(_exp_7))
local _exp_8 = entries(2, 1, 2, 1, 2, 1, 2, 1)
TS.sort(_exp_8, byHp)
print("eight:", shown(_exp_8))
local _exp_9 = entries(1, 1, 1, 1, 1, 1, 1, 1, 0)
TS.sort(_exp_9, byHp)
print("nine:", shown(_exp_9))
local _exp_10 = entries(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1)
TS.sort(_exp_10, byHp)
print("equal:", shown(_exp_10))
local many = {}
for i = 0, 39 do
	table.insert(many, (i * 7) % 5)
end
local _exp_11 = entries(unpack(many))
TS.sort(_exp_11, byHp)
print("many:", shown(_exp_11))
local _exp_12 = entries(unpack(many))
TS.sort(_exp_12, function(a, b)
	return a.hp > b.hp
end)
print("downwards:", shown(_exp_12))
local _exp_13 = entries(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
TS.sort(_exp_13, byHp)
local _exp_14 = shown(_exp_13)
local _exp_15 = entries(9, 8, 7, 6, 5, 4, 3, 2, 1, 0)
TS.sort(_exp_15, byHp)
print("in order:", _exp_14, shown(_exp_15))
-- By one thing, then by another: the second sorting keeps what the first did.
local twice = entries(3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2)
TS.sort(twice, function(a, b)
	return a.at > b.at
end)
TS.sort(twice, byHp)
print("twice:", shown(twice))
-- An error leaves the list as it was.
local kept = entries(5, 4, 3, 2, 1, 5, 4, 3, 2, 1, 0)
local ok, why = pcall(function()
	TS.sort(kept, function(a, b)
		if a.hp == 0 or b.hp == 0 then
			error("no zero", 0)
		end
		return a.hp < b.hp
	end)
	return kept
end)
print("error:", ok, (string.find(`{why}`, "no zero")) ~= nil, shown(kept))
-- A function that contradicts itself loses nothing.
for _, size in { 2, 3, 8, 9, 20 } do
	local list = {}
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < size) then
				break
			end
			table.insert(list, i)
		end
	end
	TS.sort(list, function()
		return true
	end)
	TS.sort(list, function(a, b)
		return (a + b) % 3 == 0
	end)
	local _exp_16 = #list
	TS.sort(list, function(a, b)
		return a < b
	end)
	print("contradicts itself:", _exp_16, table.concat(list, " "))
end
-- A list that holds nothing at a place, which TypeScript only takes behind a cast. The function says that it comes last, as it does in JavaScript.
local gap = { 3, nil, 1, 2 }
TS.sort(gap, function(a, b)
	return a ~= nil and (b == nil or a < b)
end)
print("a gap:", gap[1], gap[2], gap[3], gap[4])
-- What the function does to the entries while they are sorted is written over, and what it adds stays.
local changed = entries(3, 2, 1)
local first = true
TS.sort(changed, function(a, b)
	if first then
		first = false
		changed[1] = {
			hp = 9,
			at = 25,
		}
		table.insert(changed, {
			hp = 0,
			at = 24,
		})
	end
	return a.hp < b.hp
end)
print("changed:", shown(changed))
-- The function may be missing, and the list is asked for once.
local maybe = function(list, by)
	TS.sort(list, by)
	return table.concat(list, " ")
end
local _exp_16 = maybe({ 3, 1, 2 })
local _exp_17 = maybe({ 3, 1, 2 }, function(a, b)
	return a > b
end)
local _exp_18 = { 3, 1, 2 }
table.sort(_exp_18)
local _exp_19 = table.concat(_exp_18, " ")
local _exp_20 = { 3, 1, 2 }
table.sort(_exp_20, nil)
print("without:", _exp_16, _exp_17, _exp_19, table.concat(_exp_20, " "))
local made = 0
local make = function()
	made += 1
	return entries(2, 1)
end
local _exp_21 = make()
TS.sort(_exp_21, byHp)
print("made once:", shown(_exp_21), made)
local _exp_22 = make()
TS.sort(_exp_22, byHp)
print("made again:", made)
-- Luau's own does not let its function wait.
local waited = entries(3, 1, 2)
TS.sort(waited, function(a, b)
	task.wait()
	return a.hp < b.hp
end)
print("waits:", shown(waited))
return nil
