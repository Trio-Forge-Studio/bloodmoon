-- How far a tween is, by its style. The usual formulas; whether Roblox's Exponential, Elastic and Back are exactly these is
-- not written anywhere (`testing/notes/studio/questions.luau` asks it).

local missing = require("./missing")

-- Each from 0 to 1, slow at the start: the direction `In`.
local STYLES: { [string]: (number) -> number } = {
	Linear = function(t)
		return t
	end,
	Quad = function(t)
		return t ^ 2
	end,
	Cubic = function(t)
		return t ^ 3
	end,
	Quart = function(t)
		return t ^ 4
	end,
	Quint = function(t)
		return t ^ 5
	end,
	Sine = function(t)
		return 1 - math.cos(t * math.pi / 2)
	end,
	Circular = function(t)
		return 1 - math.sqrt(1 - t ^ 2)
	end,
	Exponential = function(t)
		return 2 ^ (10 * (t - 1))
	end,
	Back = function(t)
		return t ^ 2 * (2.70158 * t - 1.70158)
	end,
	Elastic = function(t)
		return -(2 ^ (10 * (t - 1))) * math.sin((t - 1.075) * 2 * math.pi / 0.3)
	end,
	Bounce = function(t)
		local left = 1 - t
		if left < 1 / 2.75 then
			return 1 - 7.5625 * left ^ 2
		elseif left < 2 / 2.75 then
			return 1 - (7.5625 * (left - 1.5 / 2.75) ^ 2 + 0.75)
		elseif left < 2.5 / 2.75 then
			return 1 - (7.5625 * (left - 2.25 / 2.75) ^ 2 + 0.9375)
		end
		return 1 - (7.5625 * (left - 2.625 / 2.75) ^ 2 + 0.984375)
	end,
}

local easing = {}

function easing.has(style: any): boolean
	return STYLES[style.Name] ~= nil
end

function easing.value(alpha: number, style: any, direction: any): number
	local ease = STYLES[style.Name]
	if not ease then
		missing.raise(`The easing style {style.Name}`, nil, 3)
	end
	local t = math.clamp(alpha, 0, 1)
	if t == 0 or t == 1 then
		return t
	elseif direction.Name == "In" then
		return ease(t)
	elseif direction.Name == "Out" then
		return 1 - ease(1 - t)
	end
	return if t < 0.5 then ease(2 * t) / 2 else 1 - ease(2 - 2 * t) / 2
end

return easing
