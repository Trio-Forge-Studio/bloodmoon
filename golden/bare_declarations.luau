-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Classes, enums and functions as the whole body of a branch or a loop.
local function run(on)
	local out = {}
	if on then
		local C
		do
			C = setmetatable({}, {
				__tostring = function()
					return "C"
				end,
			})
			C.__index = C
			function C.new(...)
				local self = setmetatable({}, C)
				return self:constructor(...) or self
			end
			function C:constructor()
				self.a = 1
			end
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
			D = setmetatable({}, {
				__tostring = function()
					return "D"
				end,
			})
			D.__index = D
			function D.new(...)
				local self = setmetatable({}, D)
				return self:constructor(...) or self
			end
			function D:constructor()
				self.b = i
			end
		end
	end
	repeat
		do
			local F
			do
				F = setmetatable({}, {
					__tostring = function()
						return "F"
					end,
				})
				F.__index = F
				function F.new(...)
					local self = setmetatable({}, F)
					return self:constructor(...) or self
				end
				function F:constructor()
				end
			end
		end
	until not (#out > 0)
	if not on then
		if on then
			local G
			do
				G = setmetatable({}, {
					__tostring = function()
						return "G"
					end,
				})
				G.__index = G
				function G.new(...)
					local self = setmetatable({}, G)
					return self:constructor(...) or self
				end
				function G:constructor()
				end
			end
		end
	end
	table.insert(out, "done")
	return table.concat(out, ",")
end
return {
	run = run,
}
