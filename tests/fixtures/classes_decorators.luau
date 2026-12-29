-- Compiled with roblox-ts v3.0.0-dev-d850993
local seen = {}
local function note(tag)
	local made = `make {tag}`
	table.insert(seen, made)
	return function(target, key, at)
		local name = tostring(key)
		local place = "-"
		if at == 0 then
			place = "first"
		end
		if at == 1 then
			place = "second"
		end
		local line = `run {tag} {name} {place}`
		table.insert(seen, line)
	end
end
local function plain(target, key, more)
	local line = `plain {key}`
	table.insert(seen, line)
end
local swapped = plain
local function seal(target)
	table.insert(seen, "seal")
	return target
end
local function mark(target)
	table.insert(seen, "mark")
end
local function whole(target, key, descriptor)
	local line = `whole {key}`
	table.insert(seen, line)
end
local tools = {
	note = note,
	plain = plain,
}
local computed = "dynamic"
local Simple
do
	Simple = setmetatable({}, {
		__tostring = function()
			return "Simple"
		end,
	})
	Simple.__index = Simple
	function Simple.new(...)
		local self = setmetatable({}, Simple)
		return self:constructor(...) or self
	end
	function Simple:constructor()
		self.field = 1
	end
	function Simple:method()
	end
	function Simple:other()
	end
	Simple.count = 2
	plain(Simple, "field")
	local _descriptor = plain(Simple, "method", {
		value = Simple.method,
	})
	if _descriptor then
		Simple.method = _descriptor.value
	end
	local _descriptor_1 = whole(Simple, "other", {
		value = Simple.other,
	})
	if _descriptor_1 then
		Simple.other = _descriptor_1.value
	end
	plain(Simple, "count")
	Simple = mark(Simple) or Simple
	Simple = seal(Simple) or Simple
end
local Ordered
do
	Ordered = setmetatable({}, {
		__tostring = function()
			return "Ordered"
		end,
	})
	Ordered.__index = Ordered
	function Ordered.new(...)
		local self = setmetatable({}, Ordered)
		return self:constructor(...) or self
	end
	function Ordered:constructor(a, b, c)
		self.value = 1
		self.value = a + b
	end
	function Ordered:make(a)
		return Ordered.new(a, a)
	end
	function Ordered:run(a, b)
		return a + b
	end
	Ordered.total = 1
	local _decorator = note("field 1")
	note("field 2")(Ordered, "value")
	_decorator(Ordered, "value")
	local _decorator_1 = note("method 1")
	local _decorator_2 = note("method 2")
	local _decorator_3 = note("param a")
	local _decorator_4 = note("param b 1")
	note("param b 2")(Ordered, "run", 1)
	_decorator_4(Ordered, "run", 1)
	_decorator_3(Ordered, "run", 0)
	local _descriptor = _decorator_2(Ordered, "run", {
		value = Ordered.run,
	})
	if _descriptor then
		Ordered.run = _descriptor.value
	end
	local _descriptor_1 = _decorator_1(Ordered, "run", {
		value = Ordered.run,
	})
	if _descriptor_1 then
		Ordered.run = _descriptor_1.value
	end
	local _decorator_5 = note("static field 1")
	note("static field 2")(Ordered, "total")
	_decorator_5(Ordered, "total")
	local _decorator_6 = note("static method")
	note("static param")(Ordered, "make", 0)
	local _descriptor_2 = _decorator_6(Ordered, "make", {
		value = Ordered.make,
	})
	if _descriptor_2 then
		Ordered.make = _descriptor_2.value
	end
	local _decorator_7 = note("class 1")
	local _decorator_8 = note("class 2")
	local _decorator_9 = note("ctor a 1")
	local _decorator_10 = note("ctor a 2")
	note("ctor c")(Ordered, nil, 2)
	_decorator_10(Ordered, nil, 0)
	_decorator_9(Ordered, nil, 0)
	Ordered = _decorator_8(Ordered) or Ordered
	Ordered = _decorator_7(Ordered) or Ordered
end
local Params
do
	Params = setmetatable({}, {
		__tostring = function()
			return "Params"
		end,
	})
	Params.__index = Params
	function Params.new(...)
		local self = setmetatable({}, Params)
		return self:constructor(...) or self
	end
	function Params:constructor()
	end
	function Params:run(a)
		return a
	end
	function Params:quiet(a, b)
		return a + b
	end
	function Params:many(a, b)
		return a + b
	end
	note("only")(Params, "run", 0)
	local _descriptor = plain(Params, "run", {
		value = Params.run,
	})
	if _descriptor then
		Params.run = _descriptor.value
	end
	plain(Params, "quiet", 0)
	local _decorator = swapped
	swapped(Params, "many", 1)
	_decorator(Params, "many", 0)
end
local Names
do
	Names = setmetatable({}, {
		__tostring = function()
			return "Names"
		end,
	})
	Names.__index = Names
	function Names.new(...)
		local self = setmetatable({}, Names)
		return self:constructor(...) or self
	end
	function Names:constructor()
		self.quoted = 1
		self.member = 1
	end
	local _key = computed
	Names[_key] = function(self) end
	Names["odd name"] = function(self) end
	local _key_1 = computed .. "x"
	Names[_key_1] = function(self) end
	function Names:late()
	end
	function Names:twice()
	end
	function Names:chosen()
	end
	local _descriptor = plain(Names, _key, {
		value = Names[_key],
	})
	if _descriptor then
		Names[_key] = _descriptor.value
	end
	local _descriptor_1 = plain(Names, "odd name", {
		value = Names["odd name"],
	})
	if _descriptor_1 then
		Names["odd name"] = _descriptor_1.value
	end
	local _descriptor_2 = plain(Names, _key_1, {
		value = Names[_key_1],
	})
	if _descriptor_2 then
		Names[_key_1] = _descriptor_2.value
	end
	plain(Names, "quoted")
	tools.plain(Names, "member")
	local _descriptor_3 = swapped(Names, "late", {
		value = Names.late,
	})
	if _descriptor_3 then
		Names.late = _descriptor_3.value
	end
	local _decorator = swapped
	local _descriptor_4 = swapped(Names, "twice", {
		value = Names.twice,
	})
	if _descriptor_4 then
		Names.twice = _descriptor_4.value
	end
	local _descriptor_5 = _decorator(Names, "twice", {
		value = Names.twice,
	})
	if _descriptor_5 then
		Names.twice = _descriptor_5.value
	end
	local _descriptor_6 = (if true then plain else swapped)(Names, "chosen", {
		value = Names.chosen,
	})
	if _descriptor_6 then
		Names.chosen = _descriptor_6.value
	end
	plain(Names, "unset")
end
local Outline
do
	Outline = {}
	function Outline:constructor()
	end
	function Outline:shared()
	end
	local _descriptor = plain(Outline, "shared", {
		value = Outline.shared,
	})
	if _descriptor then
		Outline.shared = _descriptor.value
	end
end
local function build()
	local Inner
	do
		local super = Outline
		Inner = setmetatable({}, {
			__tostring = function()
				return "Inner"
			end,
			__index = super,
		})
		Inner.__index = Inner
		function Inner.new(...)
			local self = setmetatable({}, Inner)
			return self:constructor(...) or self
		end
		function Inner:constructor(...)
			super.constructor(self, ...)
		end
		function Inner:missing()
		end
		local _descriptor = plain(Inner, "missing", {
			value = Inner.missing,
		})
		if _descriptor then
			Inner.missing = _descriptor.value
		end
		Inner = seal(Inner) or Inner
	end
	return Inner.new()
end
local Shared
do
	Shared = setmetatable({}, {
		__tostring = function()
			return "Shared"
		end,
	})
	Shared.__index = Shared
	function Shared.new(...)
		local self = setmetatable({}, Shared)
		return self:constructor(...) or self
	end
	function Shared:constructor()
		self.name = "shared"
	end
	note("shared")(Shared, "name")
	Shared = seal(Shared) or Shared
end
local made = { Simple.new().field, Ordered.new(1, 2, 3).value, Ordered:make(4).value, Params.new():run(5) }
build()
print(table.concat(seen, "\n"))
print(table.concat(made, " "))
return {
	Shared = Shared,
	made = made,
}
