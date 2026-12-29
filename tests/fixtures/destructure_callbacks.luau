-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Patterns with defaults as the parameters of callbacks, which take their types from where they stand.
local function apply(value, map)
	return map(value)
end
local function pick(state, from)
	return from(state)
end
local items = { {
	id = 1,
	name = "a",
	tags = { "x" },
}, {
	id = 2,
	name = "b",
	pos = {
		x = 3,
		y = 4,
	},
	tags = {},
} }
local _arg0 = function(_param)
	if _param == nil then
		_param = {
			id = 0,
			name = "none",
			tags = {},
		}
	end
	local id = _param.id
	local name = _param.name
	return `{id}{name}`
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#items)
for _k, _v in items do
	_newValue[_k] = _arg0(_v, _k - 1, items)
end
-- ▲ ReadonlyArray.map ▲
local names = _newValue
local _arg0_1 = function(_param)
	local _binding = _param.pos
	if _binding == nil then
		_binding = {
			x = 0,
			y = 0,
		}
	end
	local x = _binding.x
	local y = _binding.y
	return x + y
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#items)
for _k, _v in items do
	_newValue_1[_k] = _arg0_1(_v, _k - 1, items)
end
-- ▲ ReadonlyArray.map ▲
local sums = _newValue_1
local _arg0_2 = function(_param)
	local _binding = _param.tags
	local first = _binding[1]
	if first == nil then
		first = "none"
	end
	return first
end
-- ▼ ReadonlyArray.map ▼
local _newValue_2 = table.create(#items)
for _k, _v in items do
	_newValue_2[_k] = _arg0_2(_v, _k - 1, items)
end
-- ▲ ReadonlyArray.map ▲
local firsts = _newValue_2
local _arg0_3 = function(sum, _param)
	local id = _param.id
	return sum + id
end
-- ▼ ReadonlyArray.reduce ▼
local _result = 0
for _i = 1, #items do
	_result = _arg0_3(_result, items[_i], _i - 1, items)
end
-- ▲ ReadonlyArray.reduce ▲
local total = _result
local pair = function(_param)
	if _param == nil then
		_param = { 1 }
	end
	local a = _param[1]
	local b = _param[2]
	local _condition = b
	if _condition == nil then
		_condition = 10
	end
	return a + _condition
end
local known = function(_param)
	if _param == nil then
		_param = {
			x = 2,
		}
	end
	local x = _param.x
	local y = _param.y
	if y == nil then
		y = x
	end
	return x * y
end
local nested = function(_param)
	local _binding = _param.a
	if _binding == nil then
		_binding = {
			b = 5,
		}
	end
	local b = _binding.b
	return b
end
local handlers = {
	hit = function(_param)
		local damage = _param.damage
		local by = _param.by
		if by == nil then
			by = "nobody"
		end
		return `{damage} {by}`
	end,
	miss = function(_param)
		if _param == nil then
			_param = {
				damage = 0,
			}
		end
		local by = _param.by
		if by == nil then
			by = "?"
		end
		return by
	end,
}
local function chosen(state)
	local coins = pick(state, function(_param)
		local _binding = _param.data
		if _binding == nil then
			_binding = {
				coins = 0,
			}
		end
		local coins = _binding.coins
		return coins
	end)
	local open = pick(state, function(_param)
		local _binding = _param.ui
		local open = _binding.open
		return open
	end)
	return apply({ coins, open }, function(_param)
		local count = _param[1]
		local shown = _param[2]
		return if shown then count else -1
	end)
end
return {
	chosen = chosen,
	names = names,
	sums = sums,
	firsts = firsts,
	total = total,
	pair = pair,
	known = known,
	nested = nested,
	handlers = handlers,
}
