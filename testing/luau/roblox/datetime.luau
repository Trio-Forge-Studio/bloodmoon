-- DateTime. The computer's own time zone would make a test depend on where it runs, so local time is UTC.

local value = require("./value")

local M: any
local methods = {}

-- Days since 1970 of a date, and back: the calendar repeats every 400 years, which are 146097 days.
local function days(year: number, month: number, day: number): number
	local y = if month <= 2 then year - 1 else year
	local era = y // 400
	local in_era = y - era * 400
	local in_year = (153 * ((month + 9) % 12) + 2) // 5 + day - 1
	return era * 146097 + in_era * 365 + in_era // 4 - in_era // 100 + in_year - 719468
end

local function date(day_number: number): (number, number, number)
	local shifted = day_number + 719468
	local era = shifted // 146097
	local in_era = shifted - era * 146097
	local year = (in_era - in_era // 1460 + in_era // 36524 - in_era // 146096) // 365
	local in_year = in_era - (365 * year + year // 4 - year // 100)
	local part = (5 * in_year + 2) // 153
	local month = if part < 10 then part + 3 else part - 9
	return year + era * 400 + (if month <= 2 then 1 else 0), month, in_year - (153 * part + 2) // 5 + 1
end

local LENGTHS = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 }

local function month_length(year: number, month: number): number
	local leap = year % 4 == 0 and (year % 100 ~= 0 or year % 400 == 0)
	return if month == 2 and leap then 29 else LENGTHS[month]
end

local function make(milliseconds: number): any
	return value.new(M, math.floor(milliseconds))
end

-- nil when there is no such date.
local function from_parts(
	year: number,
	month: number,
	day: number,
	hour: number,
	minute: number,
	second: number,
	millisecond: number
): any
	if year < 1400 or year > 9999 or month < 1 or month > 12 or day < 1 or day > month_length(year, month) then
		return nil
	end
	return make((((days(year, month, day) * 24 + hour) * 60 + minute) * 60 + second) * 1000 + millisecond)
end

local function from_units(called: string)
	return function(...: any): any
		local n = {}
		for at, default in { 1970, 1, 1, 0, 0, 0, 0 } do
			n[at] = math.floor(value.number((select(at, ...)), at, called, default))
		end
		local made = from_parts(n[1], n[2], n[3], n[4], n[5], n[6], n[7])
		if not made then
			error(`invalid date given to '{called}'`, 2)
		end
		return made
	end
end

local function parts(raw: number): any
	local seconds = raw // 1000
	local year, month, day = date(seconds // 86400)
	local rest = seconds % 86400
	return {
		Year = year,
		Month = month,
		Day = day,
		Hour = rest // 3600,
		Minute = rest // 60 % 60,
		Second = rest % 60,
		Millisecond = raw % 1000,
	}
end

function methods.ToUniversalTime(self: any): any
	return parts(value.expect(self, M, "DateTime", 1, "ToUniversalTime"))
end

function methods.ToLocalTime(self: any): any
	return parts(value.expect(self, M, "DateTime", 1, "ToLocalTime"))
end

function methods.ToIsoDate(self: any): string
	local p = parts(value.expect(self, M, "DateTime", 1, "ToIsoDate"))
	return (string.format("%04d-%02d-%02dT%02d:%02d:%02dZ", p.Year, p.Month, p.Day, p.Hour, p.Minute, p.Second))
end

M = value.define("DateTime", {
	get = {
		UnixTimestamp = function(raw: number): number
			return raw // 1000
		end,
		UnixTimestampMillis = function(raw: number): number
			return raw
		end,
	},
	methods = methods,
	absent = "FormatUniversalTime FormatLocalTime",
	tostring = function(raw: number): string
		return tostring(raw)
	end,
})
M.__eq = function(a: any, b: any): boolean
	return value.raw(a) == value.raw(b)
end

local function from_iso(text: any): any
	if type(text) ~= "string" then
		error(`invalid argument #1 to 'fromIsoDate' (string expected, got {typeof(text)})`, 2)
	end
	local year, month, day, rest = string.match(text, "^(%d%d%d%d)-(%d%d)-(%d%d)(.*)$")
	if not year then
		return nil
	end
	local hour, minute, second, milliseconds = "0", "0", "0", 0
	if rest ~= "" then
		local h, m, s, tail = string.match(rest :: string, "^T(%d%d):(%d%d):(%d%d)(.*)$")
		if not h then
			return nil
		end
		local part, zone = string.match(tail :: string, "^(%.?%d*)(.*)$")
		if zone ~= "Z" and zone ~= "" then
			return nil
		end
		hour, minute, second = h :: string, m :: string, s :: string
		milliseconds = math.floor((tonumber(`0{part}`) or 0) * 1000 + 0.5)
	end
	local function number(digits: any): number
		return tonumber(digits) :: number
	end
	return from_parts(
		number(year),
		number(month),
		number(day),
		number(hour),
		number(minute),
		number(second),
		milliseconds
	)
end

-- now(): seconds since 1970 in the world's time.
return function(now: () -> number): any
	return value.library("DateTime", {
		now = function(): any
			return make(now() * 1000 + 1e-3)
		end,
		fromUnixTimestamp = function(seconds: any): any
			return make(math.floor(value.number(seconds, 1, "fromUnixTimestamp")) * 1000)
		end,
		fromUnixTimestampMillis = function(milliseconds: any): any
			return make(value.number(milliseconds, 1, "fromUnixTimestampMillis"))
		end,
		fromUniversalTime = from_units("fromUniversalTime"),
		fromLocalTime = from_units("fromLocalTime"),
		fromIsoDate = from_iso,
	})
end
