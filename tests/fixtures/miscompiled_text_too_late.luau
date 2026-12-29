-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An object with a `toString` of its own in a text, before something that changes it.
local Score
do
	Score = setmetatable({}, {
		__tostring = function()
			return "Score"
		end,
	})
	Score.__index = Score
	function Score.new(...)
		local self = setmetatable({}, Score)
		return self:constructor(...) or self
	end
	function Score:constructor()
		self.n = 1
	end
	function Score:toString()
		return `{self.n}`
	end
	function Score:__tostring()
		return self:toString()
	end
end
local score = Score.new()
local _original = score.n
score.n += 1
print(`{score}:{_original}`)
return nil
