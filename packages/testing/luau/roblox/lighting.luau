-- The time of day, which has three names: `ClockTime` in hours, `TimeOfDay` as a text, and the minutes after midnight.

local value = require("./value")

-- `LightingChanged` does not fire for these: four by the documentation, two that say nothing of the light, and the second
-- name of `ClockTime`.
local SILENT = {
	GlobalShadows = true,
	FogColor = true,
	FogStart = true,
	FogEnd = true,
	Name = true,
	Archivable = true,
	TimeOfDay = true,
}

-- The hours in "14:30:15"; the minutes and the seconds can be left out. nil when it is no time.
local function hours_in(text: string): number?
	local total, unit = 0, 1
	for at, part in string.split(text, ":") do
		local number = tonumber(part)
		if not number or at > 3 then
			return nil
		end
		total += number * unit
		unit /= 60
	end
	return total
end

-- parts: instances
return function(parts: any)
	local instances = parts.instances

	-- `ClockTime` is what is kept. Before anybody sets it, `TimeOfDay` counts, of the project or the default.
	local function hours(object: any): number
		local kept = instances.get(object, "ClockTime")
		if kept then
			return kept
		end
		local text = instances.get(object, "TimeOfDay")
		return value.float(if text then hours_in(text) or 0 else 14)
	end

	-- 25 o'clock is 1 o'clock of the next day.
	local function set_hours(object: any, given: number)
		local new = value.float(given % 24)
		if hours(object) ~= new then
			instances.set_quiet(object, "ClockTime", new)
			instances.changed(object, "ClockTime")
			instances.changed(object, "TimeOfDay")
		end
	end

	local function minutes(object: any): number
		return hours(object) * 60
	end

	local function set_minutes(object: any, given: any)
		set_hours(object, value.number(given, 1, "SetMinutesAfterMidnight") / 60)
	end

	instances.define("Lighting", {
		get = {
			ClockTime = hours,
			TimeOfDay = function(object: any): string
				local seconds = math.round(hours(object) * 3600) % 86400
				return string.format("%02d:%02d:%02d", seconds // 3600, seconds // 60 % 60, seconds % 60)
			end,
		},
		set = {
			ClockTime = set_hours,
			TimeOfDay = function(object: any, text: string)
				local given = hours_in(text)
				if not given then
					error(`Unable to assign property TimeOfDay. "{text}" is not a time`, 0)
				end
				set_hours(object, given)
			end,
		},
		opened = {
			LightingChanged = function(object: any)
				local kept = instances.kept(object)
				if kept.is_heard then
					return
				end
				kept.is_heard = true
				object.Changed:Connect(function(name: string)
					if not SILENT[name] then
						-- There is no Sky here, whose changes would be `true`.
						instances.fire(object, "LightingChanged", false)
					end
				end)
			end,
		},
		methods = {
			GetMinutesAfterMidnight = minutes,
			getMinutesAfterMidnight = minutes,
			SetMinutesAfterMidnight = set_minutes,
			setMinutesAfterMidnight = set_minutes,
		},
	})
end
