-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What another file exports with `let` is read where it stands each time, so that a later change shows.
local held = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "once").default
local _state = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
local add = _state.add
local limit = _state.limit
local _state_1 = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
local init = _state_1.init
local _only = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "only")
local double = _only.double
local state = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
local _late = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "late")
local LATE = _late.LATE
local start = _late.start
local seen = function()
	return _state.count
end
print(_state.count, seen(), _state_1.shown, limit, held)
add()
print(_state.count, seen(), _state_1.shown, state.count)
-- In an expression whose parts change it.
print(_state.count, add(), _state.count, _state.count + add() + _state.count)
print(table.concat({ _state.count, add(), _state.count }, ","), `{_state.count} {add()} {_state.count}`)
local kept = _state.count
add()
print(kept, _state.count, ({
	count = _state.count,
}).count, ({
	count = _state.count,
}).count, (_state.count) + 1, type(_state.count) == "number")
-- It would never end with a value that stays, but for `turns`.
local turns = 0
while _state.count < 10 and turns < 50 do
	add()
	turns += 1
end
print(_state.count, turns)
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < _state.count - 8) then
			break
		end
		if i < 3 then
			add()
		end
		print(i, _state.count)
	end
end
local _exp = add()
repeat
	local _caseValue = _state.count
	if _exp == _caseValue then
		print("the same")
		break
	end
	print("another")
until true
local _exp_1 = _state.count
repeat
	local _caseValue = add()
	if _exp_1 == _caseValue then
		print("no")
		break
	end
	if _exp_1 == limit then
		print("limit")
		break
	end
	print("neither")
until true
-- Set by a function of the other file.
local _exp_2 = _state_1.name
local _result = _state_1.player
if _result ~= nil then
	_result = _result.name
end
print(_exp_2, _result, _state_1.player == nil, _state_1.onHit(1), _state_1.Weapon.new().kind)
init("Ada")
local _exp_3 = _state_1.name
local _result_1 = _state_1.player
if _result_1 ~= nil then
	_result_1 = _result_1.name
end
print(_exp_3, _result_1, _state_1.player.score, _state_1.onHit(2), _state_1.Weapon.new().kind)
if _state_1.player ~= nil then
	_state_1.player.score += _state.count
	_state_1.player.score += 1
	local _binding = _state_1.player
	local score = _binding.score
	local who = _binding.name
	print(score, who, _state_1.player.score)
end
local _condition = _state_1.name
if _condition == nil then
	_condition = "nobody"
end
print(_condition, if _state_1.name ~= nil and #_state_1.name > 2 then "long" else "short", #{ _state_1.name, _state.count })
local _exp_4 = { 1, 2, 3 }
local _arg0 = function(n)
	return n * _state.count + (if add() > 0 then _state.count else 0)
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp_4)
for _k, _v in _exp_4 do
	_newValue[_k] = _arg0(_v, _k - 1, _exp_4)
end
-- ▲ ReadonlyArray.map ▲
local list = _newValue
print(table.concat(list, ","))
local function byDefault(from, _param)
	if from == nil then
		from = _state.count
	end
	if _param == nil then
		_param = {}
	end
	local by = _param.by
	if by == nil then
		by = _state.count
	end
	return table.concat({ from, by }, ",")
end
print(byDefault())
add()
print(byDefault(), byDefault(1, {
	by = 2,
}))
-- The default of a module.
print(_only.default)
double()
print(_only.default, _only.default + 1)
-- An import below what reads it comes first, also with what does not change.
print(_late.ready, LATE)
start()
print(_late.ready)
local last = _state.count
return {
	last = last,
}
