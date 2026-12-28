-- `toThrow`: what a function raised, against a text, a pattern, a class, an error or a matcher.
local SILENT = "Received function did not throw"

-- Luau puts `path:line: ` before a text that `error` is called with, unless it is told not to, as a `throw` tells it. It
-- says where, and is no part of the message.
local function parted(text: string): (string, string?)
	for _, pattern in { '^(%[string ".-"%]:%d+): (.*)$', "^(%S-:%d+): (.*)$", "^([^\n]-%.luau:%d+): (.*)$" } do
		local place, message = string.match(text, pattern)
		if place and not tonumber((string.match(place, "^(.*):"))) then
			return message, place
		end
	end
	return text, nil
end

local function make(host)
	local show = require("./show").make(host)
	local same = require("./equals").make(host)
	local messages = require("./messages").make(host)
	local read = same.read

	-- `trace` is that of where it was thrown, if it is known.
	local function understand(value, trace: string?)
		if type(value) == "string" then
			local message, place = parted(value)
			return { value = message, text = message, place = place or (trace and string.match(trace, "^([^\n]-:%d+)")) }
		end
		local message = read(value, "message")
		if message ~= nil then
			local name = read(value, "name")
			local is_error = type(name) == "string" and type(read(value, "stack")) == "string"
			return { value = value, text = message, has_message = true, name = if is_error then name else nil }
		end
		-- A class with a `toString` says its text itself.
		local meta = getmetatable(value)
		local speaks = type(meta) == "table" and type(rawget(meta, "__tostring")) == "function"
		return { value = value, text = if speaks then tostring(value) else show.line(value) }
	end

	local function class_text(class): string
		return show.class_name(class) or show.line(class)
	end

	return function(call, received, ...)
		local expected = (...)
		local thrown = nil
		if call.promise == "rejects" then
			-- Jest on Roblox only takes an object of its own Error class here. What a Promise of
			-- roblox-ts rejects with is whatever was thrown.
			thrown = understand(received)
		else
			local meta = getmetatable(received)
			if type(received) == "function" or (type(meta) == "table" and rawget(meta, "__call") ~= nil) then
				local trace = nil
				local finished, problem = xpcall(received, function(problem)
					trace = host.thrown_at and host.thrown_at(problem) or debug.traceback(nil, 2)
					return problem
				end)
				thrown = if finished then nil else understand(problem, trace)
			elseif call.promise == "" then
				messages.misuse(
					call,
					messages.hint(call, if expected == nil then "" else nil),
					"received value must be a function",
					show.of_type("Received", received)
				)
			end
		end

		-- What came, below `wanted`, which has the text of what was expected.
		local function report(wanted: string, label: string?, expected_text: string?)
			return function()
				local text = `{messages.hint(call, if expected == nil then "" else nil)}\n\n{wanted}`
				if not thrown then
					return `{text}{if wanted == "" then "" else "\n\n"}{SILENT}`, expected_text, nil
				end
				local shown = if thrown.has_message then show.line(thrown.text) else show.line(thrown.value)
				if label then
					local kind = if thrown.has_message then "message:" else "value:  "
					text ..= `{if wanted == "" then "" else "\n"}{string.gsub(label, "%%", kind)}{shown}`
				end
				if thrown.place then
					text ..= `\n\n      at {thrown.place}`
				end
				return text, expected_text, shown
			end
		end

		if expected == nil then
			local label = if not thrown or not thrown.has_message
				then "Thrown value: "
				elseif thrown.name then `Error name:    {show.line(thrown.name)}\nError message: `
				else "Error message: "
			return thrown ~= nil, report("", label, nil)
		end

		local never = if call.negated then "never " else ""
		local gap = if call.negated then "      " else ""
		local shown = show.line(expected)

		if show.asymmetric(expected) then
			local passed = thrown ~= nil and not not expected:asymmetricMatch(thrown.value)
			return passed, report(`Expected asymmetric matcher: {never}{shown}\n`, "Received % ", never .. shown)
		elseif type(expected) == "string" then
			local passed = thrown ~= nil
				and type(thrown.text) == "string"
				and string.find(thrown.text, expected, 1, true) ~= nil
			return passed, report(`Expected substring: {never}{shown}`, `Received %   {gap}`, never .. shown)
		elseif type(read(expected, "test")) == "function" and type(read(expected, "exec")) == "function" then
			local passed = thrown ~= nil and not not expected:test(thrown.text)
			return passed, report(`Expected pattern: {never}{shown}`, `Received % {gap}`, never .. shown)
		elseif type(expected) ~= "table" then
			messages.misuse(
				call,
				messages.hint(call),
				"expected value must be a string or regular expression or class or error",
				show.of_type("Expected", expected)
			)
		end

		local message = read(expected, "message")
		if message ~= nil then
			local passed = thrown ~= nil and same.is(thrown.text, message)
			local text = show.line(message)
			if thrown and not passed and thrown.has_message then
				local difference = show.difference(message, thrown.text, "Expected message", "Received message")
				return passed, report(difference, nil, text)
			end
			return passed, report(`Expected message: {never}{text}`, `Received % {gap}`, never .. text)
		end

		local name = class_text(expected)
		local wanted = `Expected constructor: {never}{name}`
		if thrown then
			local class = if type(thrown.value) == "table" then getmetatable(thrown.value) else nil
			if type(class) == "table" and class ~= expected then
				wanted ..= `\nReceived constructor: {gap}{class_text(class)}`
				if call.negated then
					wanted ..= ` extends {name}`
				end
			end
			wanted ..= "\n"
		end
		return thrown ~= nil and same.instance_of(thrown.value, expected), report(wanted, "Received % ", never .. name)
	end
end

return { make = make, parted = parted }
