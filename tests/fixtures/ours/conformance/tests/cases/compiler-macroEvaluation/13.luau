-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = table.remove(array, index())
local _start = index() - 1e16
local large = (table.find(array, 42, math.max(0, if _start <= -1 then #array + math.ceil(_start) else math.min(_start, #array)) + 1) or 0) - 1
local _start_1 = index() + 0.13
local fractional = (table.find(array, 42, math.max(0, if _start_1 <= -1 then #array + math.ceil(_start_1) else math.min(_start_1, #array)) + 1) or 0) - 1
return nil
