-- Compiled with roblox-ts v3.0.0-dev-d850993
-- One.
print('a', "b", 'it\'s', "say \"x\"", '"', "'", '\u{0041}az', '\u{1f600}\\u0041', 'ab')
--[[
	Two

	  three
]]
print(`a\`b\u{0041} \{x\} \{ \\\{ {1} line\
twothree`)
--[[
	four
		five
]]
local o = {
	a = 1,
	["b c"] = 2,
	['d"e'] = 3,
}
print(o.a, o['b c'], o['d"e'])
-- ! six
--
--[[
	* seven
	eight
]]
print({
	a = true,
	['b c'] = true,
	d = true,
})
-- nine
print(`{'a'}`, 'a' .. 'b')
return nil
