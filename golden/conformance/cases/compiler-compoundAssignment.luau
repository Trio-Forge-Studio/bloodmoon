-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
values[key() + 1] += values[2]
values[key() + 1] += 20
target().n *= add()
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _exp = target()
local _index = key() + 1
local _readable = _exp[_index]
values[1] = 5
_exp[_index] = _readable + (values[1])
local _exp_1 = target()
local _index_1 = key() + 1
_exp_1[_index_1] = bit32.bor(_exp_1[_index_1], values[2])
local _index_2 = key() + 1
local _result = values[_index_2] + values[2]
values[_index_2] = _result
local result = _result
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _result = values[key] + add()
values[key] = _result
local sum = _result
local flags = 7
flags = bit32.band(flags, 3)
local masked = flags
return nil
