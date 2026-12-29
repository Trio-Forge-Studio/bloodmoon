--!native
--!optimize 2
local N = 2000000

-- Today: a class without accessors.
local Plain = {}
Plain.__index = Plain
function Plain.new() local self = setmetatable({}, Plain) self:constructor() return self end
function Plain:constructor() self._x = 1 self.a = 2 self.b = 3 end
function Plain:getX() return self._x end
function Plain:m() return self.a end

-- Form A: a call written at the site, by the type. Wrong behind an interface.
local Call = {}
Call.__index = Call
function Call.new() local self = setmetatable({}, Call) self:constructor() return self end
function Call:constructor() self._x = 1 self.a = 2 self.b = 3 end
function Call:__get_x() return self._x end
function Call:m() return self.a end

-- Form B: __index is a function that looks for a getter first.
local Meta = setmetatable({}, {})
do
	local get, set = {}, {}
	function get.x(self) return self._x end
	function set.x(self, v) self._x = v end
	Meta.__index = function(self, key)
		local getter = get[key]
		if getter then return getter(self) end
		return Meta[key]
	end
	Meta.__newindex = function(self, key, value)
		local setter = set[key]
		if setter then setter(self, value) else rawset(self, key, value) end
	end
end
function Meta.new() local self = setmetatable({}, Meta) self:constructor() return self end
function Meta:constructor() self._x = 1 self.a = 2 self.b = 3 end
function Meta:m() return self.a end

-- Form B2: the same, methods first.
local First = setmetatable({}, {})
do
	local get, set = {}, {}
	function get.x(self) return self._x end
	function set.x(self, v) self._x = v end
	First.__index = function(self, key)
		local found = First[key]
		if found ~= nil then return found end
		local getter = get[key]
		if getter then return getter(self) end
		return nil
	end
	First.__newindex = function(self, key, value)
		local setter = set[key]
		if setter then setter(self, value) else rawset(self, key, value) end
	end
end
function First.new() local self = setmetatable({}, First) self:constructor() return self end
function First:constructor() self._x = 1 self.a = 2 self.b = 3 end
function First:m() return self.a end

-- Form B3: B, with rawset for the fields that the class declares.
local Raw = setmetatable({}, {})
do
	local get, set = {}, {}
	function get.x(self) return self._x end
	function set.x(self, v) self._x = v end
	Raw.__index = function(self, key)
		local getter = get[key]
		if getter then return getter(self) end
		return Raw[key]
	end
	Raw.__newindex = function(self, key, value)
		local setter = set[key]
		if setter then setter(self, value) else rawset(self, key, value) end
	end
end
function Raw.new() local self = setmetatable({}, Raw) self:constructor() return self end
function Raw:constructor() rawset(self, "_x", 1) rawset(self, "a", 2) rawset(self, "b", 3) end
function Raw:m() return self.a end

-- Form D: every read where the type says "getter" asks a function, which may wait.
local getters = { [Plain] = nil }
local Ask = {}
Ask.__index = Ask
Ask.__getters = { x = function(self) return self._x end }
function Ask.new() local self = setmetatable({}, Ask) self:constructor() return self end
function Ask:constructor() self._x = 1 self.a = 2 self.b = 3 end
local function ask(object, key)
	local class = getmetatable(object)
	local all = class and class.__getters
	local getter = all and all[key]
	if getter then return getter(object) end
	return object[key]
end

local function time(name, f)
	local best = math.huge
	for _ = 1, 7 do
		local t = os.clock()
		f()
		best = math.min(best, os.clock() - t)
	end
	print(string.format("%-28s %6.1f ns", name, best / N * 1e9))
end

local sink = 0
local forms = { Plain = Plain, Call = Call, Meta = Meta, First = First, Raw = Raw, Ask = Ask }
for _, name in { "Plain", "Call", "Meta", "First", "Raw", "Ask" } do
	local class = forms[name]
	local o = class.new()
	print("-- " .. name)
	if name == "Plain" then
		time("read x (method)", function() for _ = 1, N do sink += o:getX() end end)
	elseif name == "Call" then
		time("read x", function() for _ = 1, N do sink += o:__get_x() end end)
	elseif name == "Ask" then
		time("read x", function() for _ = 1, N do sink += ask(o, "x") end end)
	else
		time("read x", function() for _ = 1, N do sink += o.x end end)
	end
	time("read an ordinary field", function() for _ = 1, N do sink += o.a end end)
	if name ~= "Ask" then time("call a method", function() for _ = 1, N do sink += o:m() end end) end
	time("write an ordinary field", function() for i = 1, N do o.b = i end end)
	time("make an instance", function() for _ = 1, N do class.new() end end)
end
