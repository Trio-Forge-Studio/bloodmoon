-- How far a tween is, by its style. Each step is rounded to 32 bits where Roblox does it, so `Exponential`, `Elastic`, `Back`,
-- `Bounce` and `Circular` give its digits; the others are done the same way, and were not compared.

local missing = require("./missing")
local value = require("./value")

local float = value.float

-- Each from 0 to 1, slow at the start: the direction `In`.
local STYLES: { [string]: (number) -> number } = {
	Linear = function(t)
		return t
	end,
	Quad = function(t)
		return t * t
	end,
	Cubic = function(t)
		return float(t * t) * t
	end,
	Quart = function(t)
		return float(float(t * t) * t) * t
	end,
	Quint = function(t)
		return float(float(float(t * t) * t) * t) * t
	end,
	Sine = function(t)
		return 1 - float(math.cos(float(t * float(math.pi / 2))))
	end,
	Circular = function(t)
		return 1 - float(math.sqrt(float(1 - float(t * t))))
	end,
	Exponential = function(t)
		return 2 ^ float(10 * float(t - 1))
	end,
	Back = function(t)
		local over = float(1.70158)
		return float(t * t) * float(float(float(over + 1) * t) - over)
	end,
	Elastic = function(t)
		return math.sin(13 * math.pi / 2 * t) * 2 ^ float(10 * float(t - 1))
	end,
	Bounce = function(t)
		local left = float(1 - t)
		if left < 1 / 2.75 then
			return 1 - 7.5625 * left * left
		end
		local from, add = 2.625, 0.984375
		if left < 2 / 2.75 then
			from, add = 1.5, 0.75
		elseif left < 2.5 / 2.75 then
			from, add = 2.25, 0.9375
		end
		left -= from / 2.75
		return 1 - (7.5625 * left * left + add)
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
	local t = float(math.clamp(alpha, 0, 1))
	if t == 0 or t == 1 then
		return t
	elseif direction.Name == "In" then
		return float(ease(t))
	elseif direction.Name == "Out" then
		return float(1 - float(ease(float(1 - t))))
	end
	return if t < 0.5
		then float(float(ease(float(2 * t))) * 0.5)
		else float(1 - float(float(ease(float(2 - float(2 * t)))) * 0.5))
end

return easing
