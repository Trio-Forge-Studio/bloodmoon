-- JSON, for HttpService and for the class database.

local copy = require("./copy")
local kind = require("./kind")
local missing = require("./missing")

local json = {}

local ESCAPES: { [string]: string } = {
	['"'] = '\\"',
	["\\"] = "\\\\",
	["\b"] = "\\b",
	["\f"] = "\\f",
	["\n"] = "\\n",
	["\r"] = "\\r",
	["\t"] = "\\t",
}

local function quote(text: string): string
	if not utf8.len(text) then
		error("Can't convert to JSON", 0)
	end
	return '"'
		.. string.gsub(text, '[%z\1-\31"\\]', function(char)
			return ESCAPES[char] or string.format("\\u%04x", string.byte(char))
		end)
		.. '"'
end

-- 1e100, where Luau writes 1e+100. That 1e-7 has no 0 either is a guess.
function json.number(value: number): string
	return (string.gsub(string.gsub(tostring(value), "e%+", "e"), "e%-0", "e-"))
end

local function write(value: any, out: { string }, open: { [any]: boolean })
	local found = kind.typeof(value)
	if value == nil then
		table.insert(out, "null")
	elseif found == "string" then
		table.insert(out, quote(value))
	elseif found == "boolean" then
		table.insert(out, tostring(value))
	elseif found == "number" then
		if value ~= value or value == math.huge or value == -math.huge then
			local text = if value ~= value then "nan" elseif value > 0 then "inf" else "-inf"
			table.insert(out, `\{"m":null,"t":"numeric","v":"{text}"}`)
		else
			table.insert(out, json.number(value))
		end
	elseif found == "table" then
		if open[value] then
			error("tables cannot be cyclic", 0)
		end
		open[value] = true
		if #value > 0 or next(value) == nil then
			-- With both numbers and names as keys, the names are left out.
			table.insert(out, "[")
			for at = 1, #value do
				if at > 1 then
					table.insert(out, ",")
				end
				write(value[at], out, open)
			end
			table.insert(out, "]")
		else
			local first = true
			table.insert(out, "{")
			for key, one in value do
				if not first then
					table.insert(out, ",")
				end
				first = false
				table.insert(out, quote(copy.key(key)))
				table.insert(out, ":")
				write(one, out, open)
			end
			table.insert(out, "}")
		end
		open[value] = nil
	elseif found == "buffer" then
		missing.raise("A buffer in JSON", "how Roblox writes it is not known", 0)
	else
		-- Functions, instances, items of enums and all other types.
		table.insert(out, "null")
	end
end

function json.encode(value: any): string
	local out = {}
	write(value, out, {})
	return table.concat(out)
end

local BACK: { [string]: string } =
	{ ['"'] = '"', ["\\"] = "\\", ["/"] = "/", b = "\b", f = "\f", n = "\n", r = "\r", t = "\t" }

local function fail(): never
	error("Can't parse JSON", 0)
end

local read: (string, number) -> (any, number)

local function skip(text: string, at: number): number
	return string.find(text, "[^ \t\r\n]", at) or #text + 1
end

local function read_text(text: string, at: number): (string, number)
	local out = {}
	at += 1
	while true do
		local stop = string.find(text, '[%z\1-\31"\\]', at)
		if not stop then
			fail()
		end
		table.insert(out, string.sub(text, at, stop - 1))
		local char = string.sub(text, stop, stop)
		if char == '"' then
			return table.concat(out), stop + 1
		elseif char ~= "\\" then
			fail()
		end
		local code = string.sub(text, stop + 1, stop + 1)
		at = stop + 2
		if code == "u" then
			local unit = tonumber(string.match(text, "^%x%x%x%x", at) or fail(), 16) :: number
			at += 4
			if unit >= 0xD800 and unit < 0xDC00 then
				-- Two of them make one letter.
				local low = tonumber(string.match(text, "^\\u([dD][c-fC-F]%x%x)", at) or fail(), 16) :: number
				unit = 0x10000 + (unit - 0xD800) * 0x400 + (low - 0xDC00)
				at += 6
			end
			table.insert(out, utf8.char(unit))
		else
			table.insert(out, BACK[code] or fail())
		end
	end
end

local NUMBERS: { [any]: number } = { inf = math.huge, ["-inf"] = -math.huge, nan = 0 / 0 }
local WORDS: { { any } } = { { "true", true }, { "false", false }, { "null", nil } }

function read(text: string, from: number): (any, number)
	local at = skip(text, from)
	local char = string.sub(text, at, at)
	if char == '"' then
		return read_text(text, at)
	elseif char == "[" then
		local list, count = {}, 0
		at = skip(text, at + 1)
		if string.sub(text, at, at) == "]" then
			return list, at + 1
		end
		while true do
			local value
			value, at = read(text, at)
			count += 1
			list[count] = value
			at = skip(text, at)
			local after = string.sub(text, at, at)
			if after == "]" then
				return list, at + 1
			elseif after ~= "," then
				fail()
			end
			at += 1
		end
	elseif char == "{" then
		local map: { [string]: any } = {}
		-- What has no number in JSON comes back from the form it was written in.
		local is_number = false
		at = skip(text, at + 1)
		if string.sub(text, at, at) == "}" then
			return map, at + 1
		end
		while true do
			at = skip(text, at)
			if string.sub(text, at, at) ~= '"' then
				fail()
			end
			local key, value
			key, at = read_text(text, at)
			at = skip(text, at)
			if string.sub(text, at, at) ~= ":" then
				fail()
			end
			value, at = read(text, at + 1)
			map[key] = value
			is_number = is_number or key == "m" and value == nil
			at = skip(text, at)
			local after = string.sub(text, at, at)
			if after == "}" then
				local number = if is_number and map.t == "numeric" then NUMBERS[map.v] else nil
				return number or map, at + 1
			elseif after ~= "," then
				fail()
			end
			at += 1
		end
	end
	for _, word in WORDS do
		if string.sub(text, at, at + #word[1] - 1) == word[1] then
			return word[2], at + #word[1]
		end
	end
	local digits = string.match(text, "^-?%d+%.?%d*[eE]?[+-]?%d*", at)
	local number = if digits then tonumber(digits) else nil
	-- `01` and `1.` are numbers for Luau and not for JSON.
	if not number or string.find(digits :: string, "^-?0%d") or string.find(`{digits} `, "%.%D") then
		fail()
	end
	return number, at + #(digits :: string)
end

function json.decode(text: string): any
	local value, at = read(text, 1)
	if skip(text, at) <= #text then
		fail()
	end
	return value
end

return json
