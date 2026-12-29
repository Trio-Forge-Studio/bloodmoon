-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Lists and maps put to work: sorting, grouping, picking by weight, a spatial grid.
local function group(list, by)
	local out = {}
	for _, v in list do
		local k = by(v)
		local held = out[k]
		if held then
			table.insert(held, v)
		else
			out[k] = { v }
		end
	end
	return out
end
local function weighted(list, rng)
	if rng == nil then
		rng = Random.new()
	end
	local _arg0 = function(n, _param)
		local w = _param[2]
		return n + w
	end
	-- ▼ ReadonlyArray.reduce ▼
	local _result = 0
	for _i = 1, #list do
		_result = _arg0(_result, list[_i], _i - 1, list)
	end
	-- ▲ ReadonlyArray.reduce ▲
	local sum = _result
	local at = rng:NextNumber(0, sum)
	for _, _binding in list do
		local v = _binding[1]
		local w = _binding[2]
		at -= w
		if at <= 0 then
			return v
		end
	end
	return list[#list][1]
end
local Grid
do
	Grid = setmetatable({}, {
		__tostring = function()
			return "Grid"
		end,
	})
	Grid.__index = Grid
	function Grid.new(...)
		local self = setmetatable({}, Grid)
		return self:constructor(...) or self
	end
	function Grid:constructor(size)
		self.size = size
		self.cells = {}
		self.key = function(v)
			local _binding = v / self.size
			local X = _binding.X
			local Z = _binding.Z
			return `{math.floor(X)}:{math.floor(Z)}`
		end
	end
	function Grid:add(...)
		local items = { ... }
		for _, i in items do
			local k = self.key(i.at)
			local c = self.cells[k]
			if not c then
				local _exp = self.cells
				c = {}
				_exp[k] = c
			end
			c[i] = true
		end
		return self
	end
	function Grid:near(v, radius)
		return TS.generator(function()
			local r = math.ceil(radius / self.size)
			for x = -r, r do
				for z = -r, r do
					for i in self.cells[self.key(v + Vector3.new(x, 0, z) * self.size)] or {} do
						if (i.at - v).Magnitude <= radius then
							coroutine.yield(i)
						end
					end
				end
			end
		end)
	end
end
local enemies = { {
	name = "a",
	hp = 5,
	at = Vector3.zero,
	drops = { { "coin", 3 }, { "gem", 1 } },
	kind = "melee",
}, {
	name = "b",
	hp = 50,
	at = Vector3.new(9, 0, 9),
	drops = { { "crown", 1 } },
	kind = "boss",
} }
local grid = Grid.new(4):add(unpack(enemies))
for _result in grid:near(Vector3.one, 5).next do
	if _result.done then
		break
	end
	local e = _result.value
	print(e.name, weighted(e.drops))
end
local groups = group(enemies, function(e)
	return e.kind
end)
local _arg0 = function(list, kind)
	local _arg0_1 = function(e)
		return e.name
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0_1(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return print(kind, table.concat(_newValue, "/"))
end
for _k, _v in groups do
	_arg0(_v, _k, groups)
end
local _arg0_1 = function(e)
	return e.hp > 1
end
-- ▼ ReadonlyArray.filter ▼
local _newValue = {}
local _length = 0
for _k, _v in enemies do
	if _arg0_1(_v, _k - 1, enemies) == true then
		_length += 1
		_newValue[_length] = _v
	end
end
-- ▲ ReadonlyArray.filter ▲
table.sort(_newValue, function(x, y)
	return x.hp > y.hp
end)
local worst = _newValue[1]
local title = worst.name
local _binding = worst.drops
local _binding_1 = _binding[1]
if _binding_1 == nil then
	_binding_1 = { "none" }
end
local first = _binding_1[1]
local others = table.move(_binding, 2, #_binding, 1, {})
local _rest = {}
local _extracted = {
	name = true,
	drops = true,
}
for _key, _value in worst do
	if not _extracted[_key] then
		_rest[_key] = _value
	end
end
local rest = _rest
print(title, first, #others, rest.hp, rest.kind)
local table1 = {
	boss = { worst },
}
local _result = table1.boss
if _result ~= nil then
	_result = _result[1].hp
end
local _condition = _result
if _condition == nil then
	_condition = -1
end
local _result_1 = table1.melee
if _result_1 ~= nil then
	_result_1 = #_result_1
end
print(_condition, _result_1, table1.x ~= nil)
local best
for _, e in enemies do
	if not best or e.hp > best.hp then
		best = e
	end
end
local _result_2 = best
if _result_2 ~= nil then
	_result_2 = _result_2.name
end
print(_result_2, best.at.Magnitude)
local _array = {}
local _length_1 = #_array
table.move(enemies, 1, #enemies, _length_1 + 1, _array)
local sorted = _array
table.sort(sorted, function(p, q)
	return p.name < q.name
end)
local _arg0_2 = function(e)
	return e.kind == "boss"
end
-- ▼ ReadonlyArray.findIndex ▼
local _result_3 = -1
for _i, _v in sorted do
	if _arg0_2(_v, _i - 1, sorted) == true then
		_result_3 = _i - 1
		break
	end
end
-- ▲ ReadonlyArray.findIndex ▲
local _arg0_3 = function(e)
	return e.hp <= 0
end
-- ▼ ReadonlyArray.some ▼
local _result_4 = false
for _k, _v in enemies do
	if _arg0_3(_v, _k - 1, enemies) then
		_result_4 = true
		break
	end
end
-- ▲ ReadonlyArray.some ▲
local _arg0_4 = function(e)
	return #e.drops > 0
end
-- ▼ ReadonlyArray.every ▼
local _result_5 = true
for _k, _v in enemies do
	if not _arg0_4(_v, _k - 1, enemies) then
		_result_5 = false
		break
	end
end
-- ▲ ReadonlyArray.every ▲
print(_result_3, _result_4, _result_5)
return nil
