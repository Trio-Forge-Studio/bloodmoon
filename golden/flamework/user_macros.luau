-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A call is a macro when the symbol of what it calls says so, whatever its signature says.
local Base
do
	Base = setmetatable({}, {
		__tostring = function()
			return "Base"
		end,
	})
	Base.__index = Base
	function Base.new(...)
		local self = setmetatable({}, Base)
		return self:constructor(...) or self
	end
	function Base:constructor(tag, id)
		self.tag = tag
		self.id = id
	end
end
local Next
do
	local super = Base
	Next = setmetatable({}, {
		__tostring = function()
			return "Next"
		end,
		__index = super,
	})
	Next.__index = Next
	function Next.new(...)
		local self = setmetatable({}, Next)
		return self:constructor(...) or self
	end
	function Next:constructor()
		super.constructor(self, "next")
	end
end
-- @metadata macro
local Asking
do
	Asking = setmetatable({}, {
		__tostring = function()
			return "Asking"
		end,
	})
	Asking.__index = Asking
	function Asking.new(...)
		local self = setmetatable({}, Asking)
		return self:constructor(...) or self
	end
	function Asking:constructor(tag, id)
		self.tag = tag
		self.id = id
	end
end
local After
do
	local super = Asking
	After = setmetatable({}, {
		__tostring = function()
			return "After"
		end,
		__index = super,
	})
	After.__index = After
	function After.new(...)
		local self = setmetatable({}, After)
		return self:constructor(...) or self
	end
	function After:constructor()
		super.constructor(self, "after")
	end
end
-- A class with a macro for a decorator is one itself.
local Named
local Listed
do
	Listed = setmetatable({}, {
		__tostring = function()
			return "Listed"
		end,
	})
	Listed.__index = Listed
	function Listed.new(...)
		local self = setmetatable({}, Listed)
		return self:constructor(...) or self
	end
	function Listed:constructor(id)
		self.id = id
	end
	Listed = Named("$p:string")(Listed) or Listed
end
-- @metadata macro
function Named(id)
	return function(target)
		return print(target, id)
	end
end
local Tools
do
	Tools = setmetatable({}, {
		__tostring = function()
			return "Tools"
		end,
	})
	Tools.__index = Tools
	function Tools.new(...)
		local self = setmetatable({}, Tools)
		return self:constructor(...) or self
	end
	function Tools:constructor()
		self.arrow = function(id)
			return id
		end
	end
	function Tools:make(id)
		return id
	end
	function Tools:plain(id)
		return id
	end
	function Tools:get(id, text)
		return `{id}{text}`
	end
	function Tools:pick(what, id)
		return `{what}{id}`
	end
end
-- @metadata macro
local function chosen(what, id)
	return `{what}{id}`
end
-- @metadata macro
local both = function(inner, id)
	return `{inner}{id}`
end
-- @metadata macro
local function made()
	return { Next.new(), Base.new("b"), Base.new("b", "own"), Asking.new("a", "$p:string"), After.new(), Listed.new("user_macros@Base") }
end
local function called(tools, wide, callable, maybe)
	local alias = both
	local held = {
		inside = function(id)
			return id
		end,
		method = function(self, id)
			return id
		end,
	}
	local _exp = Tools:make("$p:string")
	local _exp_1 = Tools:plain()
	local _exp_2 = tools:get("@rbxts/types:include/generated/None@Part", "Part")
	local _result = maybe
	if _result ~= nil then
		_result = _result:get("@rbxts/types:include/generated/None@Part", "Part")
	end
	print(_exp, _exp_1, _exp_2, _result, tools.get(tools))
	print((tools.arrow("$p:string")), tools:pick("a", "$p:string"), tools:pick(1, "$p:number"), wide:ask("a", "$p:string"), wide:ask(1, "$p:number"), chosen("a", "$p:string"), chosen(1, "$p:number"))
	print(both(both(), "$p:string"), both(nil, "$p:string"), both("x", "$p:string"), alias())
	print(both(nil, "$p:string"), callable(), (held.inside("$p:string")), (held:method("$p:string")))
end
-- One in parentheses, and one under a `!`, have no symbol.
local function wrapped()
	return { both(), both() }
end
return {
	made = made,
	called = called,
	wrapped = wrapped,
}
