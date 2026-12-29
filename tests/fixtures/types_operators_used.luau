-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What type operators give decides how values are read, called and gone through.
local Emitter
do
	Emitter = setmetatable({}, {
		__tostring = function()
			return "Emitter"
		end,
	})
	Emitter.__index = Emitter
	function Emitter.new(...)
		local self = setmetatable({}, Emitter)
		return self:constructor(...) or self
	end
	function Emitter:constructor()
		self.listeners = {}
	end
	function Emitter:on(key, listener)
		local _exp = self.listeners
		local _value = _exp[key]
		if _value == nil then
			_value = {}
			_exp[key] = _value
		end
		local list = _value
		table.insert(list, listener)
		return self
	end
	function Emitter:emit(key, ...)
		local args = { ... }
		local _result = self.listeners[key]
		if _result ~= nil then
			local _arg0 = function(listener)
				return listener(unpack(args))
			end
			for _k, _v in _result do
				_arg0(_v, _k - 1, _result)
			end
		end
	end
end
local function events()
	local seen = {}
	local emitter = Emitter.new()
	emitter:on("score", function(who, points)
		table.insert(seen, who .. tostring(points))
		return #seen
	end):on("tick", function()
		table.insert(seen, "tick")
		return #seen
	end)
	emitter:emit("score", "a", 2)
	emitter:emit("tick")
	return table.concat(seen, ",")
end
local function parsed()
	local _binding = parse({
		name = "string",
		inner = {
			count = "number",
			tags = "list",
		},
		tags = "list",
	})
	local name = _binding.name
	local inner = _binding.inner
	local tags = _binding.tags
	local total = inner.count + 1
	for _, tag in inner.tags do
		total += #tag
	end
	return `{string.upper(name)} {total} {tags[1]} {#tags}`
end
local function read(item)
	return if item.kind == "text" then #item.value else item.value + 1
end
local function pick(items, kind)
	local _arg0 = function(item)
		return item.kind == kind
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in items do
		if _arg0(_v, _k - 1, items) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local _arg0_1 = function(item)
		return item.value
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#_newValue)
	for _k, _v in _newValue do
		_newValue_1[_k] = _arg0_1(_v, _k - 1, _newValue)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue_1
end
local _exp = pick({ {
	kind = "text",
	value = "abc",
}, {
	kind = "count",
	value = 1,
} }, "text")
local _arg0 = function(text)
	return #text
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local texts = _newValue
local function longest()
	local _exp_1 = flat({ { "a" }, { { "bcd" } } })
	local _arg0_1 = function(size, text)
		return math.max(size, #text)
	end
	-- ▼ ReadonlyArray.reduce ▼
	local _result = 0
	for _i = 1, #_exp_1 do
		_result = _arg0_1(_result, _exp_1[_i], _i - 1, _exp_1)
	end
	-- ▲ ReadonlyArray.reduce ▲
	return _result
end
return {
	events = events,
	parsed = parsed,
	read = read,
	pick = pick,
	longest = longest,
	Emitter = Emitter,
	texts = texts,
}
