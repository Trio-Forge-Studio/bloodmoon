-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function get(value)
	return function(arg)
		return value + arg
	end
end
local x = 1
local other = 2
local _original = other
other += 1
get(x)(id(_original))
local _fn = get(x)
local _original_1 = x
x += 1
_fn(id(_original_1))
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local i = 0
Box.new()
tag({ "plain" })
local _original = i
i += 1
Box.new(_original)
local _original_1 = i
i += 1
tag({ "value ", "" }, _original_1)
boxes[i + 1].new(i)
tags[i + 1]({ "value ", "" }, i)
local _exp = boxes[i + 1]
local _original_2 = i
i += 1
_exp.new(_original_2)
local _exp_1 = tags[i + 1]
local _original_3 = i
i += 1
_exp_1({ "value ", "" }, _original_3)
return nil
