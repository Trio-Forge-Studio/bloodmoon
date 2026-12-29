-- `expect.anything()` and the others that stand for many values inside an expected one.
-- `expect.never.stringContaining(...)` is the same matcher with `inverse`.

-- show.luau writes the fields `shows` and `sample` of a matcher as `StringContaining "a"`.
local function make(host)
	local show = require("./show").make(host)
	local same = require("./equals").make(host)
	local typeof = host.typeof

	-- `accepts` decides; `kind` is the type of the values it can accept.
	local function class(name: string, kind: string, accepts, write)
		local matcher = {}
		matcher.__index = matcher

		function matcher:asymmetricMatch(other): boolean
			return (not not accepts(self.sample, other, self)) ~= self.inverse
		end

		function matcher:toString(): string
			return self.name
		end

		function matcher:getExpectedType(): string
			return kind
		end

		function matcher:toAsymmetricMatcher(): string
			return if write then write(self) else show.line(self)
		end

		return function(sample, inverse: boolean?, extra)
			-- Jest puts the "Not" before the last word: StringNotContaining.
			local full = if inverse then string.gsub(name, "%u%l+$", "Not%0") else name
			return setmetatable({
				sample = sample,
				inverse = inverse == true,
				name = full,
				shows = if write then nil else full,
				extra = extra,
			}, matcher)
		end
	end

	local function needs(kind: string, sample)
		if type(sample) ~= kind then
			error(`Expected is not a {string.gsub(kind, "^%l", string.upper)}`, 0)
		end
	end

	local function plain(self): string
		return self.name
	end

	local any = class("Any", "any", function(sample, other)
		return if type(sample) == "string" then typeof(other) == sample else same.instance_of(other, sample)
	end, function(self)
		return `Any<{tostring(self.sample)}>`
	end)

	local anything = class("Anything", "any", function(_, other)
		return other ~= nil
	end, plain)

	local nothing = class("Nothing", "nil", function(_, other)
		return other == nil
	end, plain)

	local callable = class("Callable", "function", function(_, other)
		if type(other) == "function" then
			return true
		end
		local meta = getmetatable(other)
		return type(meta) == "table" and type(rawget(meta, "__call")) == "function"
	end, function(self)
		return if self.inverse then "Not Callable" else "Callable"
	end)

	local array_containing = class("ArrayContaining", "array", function(sample, other)
		if #sample == 0 then
			return true
		elseif typeof(other) ~= "table" or not same.is_list(other) then
			return false
		end
		for _, item in sample do
			local found = false
			for _, candidate in other do
				if same.equals(item, candidate) then
					found = true
					break
				end
			end
			if not found then
				return false
			end
		end
		return true
	end)

	local object_containing = class("ObjectContaining", "object", function(sample, other)
		for key, value in next, sample do
			local content = same.read(other, key)
			if content == nil or not same.equals(value, content) then
				return false
			end
		end
		return true
	end)

	local string_containing = class("StringContaining", "string", function(sample, other)
		return type(other) == "string" and string.find(other, sample, 1, true) ~= nil
	end)

	-- A pattern is Luau's, or an object with `test`, as RegExp is on Roblox.
	local string_matching = class("StringMatching", "string", function(sample, other)
		if type(other) ~= "string" then
			return false
		elseif type(sample) == "string" then
			return string.find(other, sample) ~= nil
		end
		return sample:test(other)
	end)

	local close_to = class("NumberCloseTo", "number", function(sample, other, self)
		if type(other) ~= "number" then
			return false
		end
		return other == sample or math.abs(sample - other) < 10 ^ -self.extra / 2
	end, function(self)
		return `{self.name} {self.sample} ({self.extra} digit{if self.extra == 1 then "" else "s"})`
	end)

	-- Those that can be negated.
	local function pairs_of(inverse: boolean)
		return {
			arrayContaining = function(sample)
				if typeof(sample) ~= "table" or not same.is_list(sample) then
					error(`You must provide an array to ArrayContaining, not '{typeof(sample)}'.`, 0)
				end
				return array_containing(sample, inverse)
			end,
			objectContaining = function(sample)
				if typeof(sample) ~= "table" then
					error(`You must provide an object to ObjectContaining, not '{typeof(sample)}'.`, 0)
				end
				return object_containing(sample, inverse)
			end,
			stringContaining = function(sample)
				needs("string", sample)
				return string_containing(sample, inverse)
			end,
			stringMatching = function(sample)
				if type(same.read(sample, "test")) ~= "function" then
					needs("string", sample)
				end
				return string_matching(sample, inverse)
			end,
			closeTo = function(sample, precision: number?)
				needs("number", sample)
				return close_to(sample, inverse, precision or 2)
			end,
			callable = function()
				return callable(nil, inverse)
			end,
		}
	end

	local matchers = pairs_of(false)
	matchers.never = pairs_of(true)
	matchers["not"] = matchers.never

	function matchers.any(sample)
		if type(sample) ~= "string" and typeof(sample) ~= "table" then
			error(
				"any() expects to be passed a typename string or a prototype class. "
					.. "Please pass one or use anything() to match any object.",
				0
			)
		end
		return any(sample)
	end

	function matchers.anything()
		return anything()
	end

	function matchers.nothing()
		return nothing()
	end

	-- What `expect.extend` adds: `expect.toBeEven()` inside an expected value. `decide` runs the matcher.
	local function custom(name: string, decide, inverse: boolean, sample)
		return class(name, "any", function(_, other)
			return decide(other, sample)
		end, function(self)
			local arguments = {}
			for place = 1, sample.n do
				arguments[place] = show.line(sample[place])
			end
			return `{if self.inverse then "never." else ""}{name}<{table.concat(arguments, ", ")}>`
		end)(sample, inverse)
	end

	return { matchers = matchers, custom = custom }
end

return { make = make }
