-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Enums and functions as the whole body of a branch or a loop. TypeScript 7.1 refuses a class there.
local function run(on)
	local out = {}
	if on then
		local C
		do
			local _inverse = {}
			C = setmetatable({}, {
				__index = _inverse,
			})
			C.A = 1
			_inverse[1] = "A"
		end
	else
		local E
		do
			local _inverse = {}
			E = setmetatable({}, {
				__index = _inverse,
			})
			E.A = 0
			_inverse[0] = "A"
		end
	end
	if on then
		local function f()
			return 1
		end
	end
	for _, i in { 1, 2 } do
		local D
		do
			local _inverse = {}
			D = setmetatable({}, {
				__index = _inverse,
			})
			D.B = 0
			_inverse[0] = "B"
		end
	end
	repeat
		do
			local F = {}
		end
	until not (#out > 0)
	if not on then
		if on then
			local G = {}
		end
	end
	table.insert(out, "done")
	return table.concat(out, ",")
end
return {
	run = run,
}
