-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `in` finds what belongs to the class in an instance of it.
local Team
do
	Team = setmetatable({}, {
		__tostring = function()
			return "Team"
		end,
	})
	Team.__index = Team
	function Team.new(...)
		local self = setmetatable({}, Team)
		return self:constructor(...) or self
	end
	function Team:constructor()
		self.size = 1
	end
	function Team:found()
	end
	function Team:name()
	end
	Team.score = 5
end
local team = Team.new()
print("a static field:", team.score ~= nil)
print("a static method:", team.found ~= nil)
print("a field:", team.size ~= nil)
print("a method:", team.name ~= nil)
return nil
