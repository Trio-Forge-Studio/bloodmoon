-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- With `emitDecoratorMetadata`, a class that a decorated declaration only names in its types is imported.
local A = TS.import(script, script, "a").A
local D = TS.import(script, script, "d").D
local E = TS.import(script, script, "e").E
local G = TS.import(script, script, "g").G
local H = TS.import(script, script, "h").H
local I = TS.import(script, script, "i").I
local J = TS.import(script, script, "j").J
local L = TS.import(script, script, "l").L
local O = TS.import(script, script, "o").O
local P = TS.import(script, script, "p").P
local _enums = TS.import(script, script, "enums")
local Whole = _enums.default
local Loose = _enums.Loose
local Space = _enums.Space
local all = TS.import(script, script, "q")
local R = TS.import(script, script, "r").R
local First
do
	First = setmetatable({}, {
		__tostring = function()
			return "First"
		end,
	})
	First.__index = First
	function First.new(...)
		local self = setmetatable({}, First)
		return self:constructor(...) or self
	end
	function First:constructor(a, b, c, ...)
		local rest = { ... }
		self.c = c
	end
	function First:method(e)
		return nil
	end
	function First:decorated(g, h)
		return nil
	end
	function First:arguments(l, p)
		return nil
	end
	local _descriptor = on(First, "decorated", {
		value = First.decorated,
	})
	if _descriptor then
		First.decorated = _descriptor.value
	end
	on(First, "field")
	make(1)(First, "arguments", 0)
	First = on(First) or First
end
local Second
do
	Second = setmetatable({}, {
		__tostring = function()
			return "Second"
		end,
	})
	Second.__index = Second
	function Second.new(...)
		local self = setmetatable({}, Second)
		return self:constructor(...) or self
	end
	function Second:constructor()
	end
	on(Second, "n")
	on(Second, "o")
	on(Second, "fixed")
	on(Second, "loose")
	on(Second, "shape")
	on(Second, "held")
	on(Second, "whole")
	on(Second, "all")
	on(Second, "m")
end
local Third
do
	Third = setmetatable({}, {
		__tostring = function()
			return "Third"
		end,
	})
	Third.__index = Third
	function Third.new(...)
		local self = setmetatable({}, Third)
		return self:constructor(...) or self
	end
	function Third:constructor(p, r)
	end
	make(2)(Third, nil, 1)
end
local Fourth
do
	Fourth = setmetatable({}, {
		__tostring = function()
			return "Fourth"
		end,
	})
	Fourth.__index = Fourth
	function Fourth.new(...)
		local self = setmetatable({}, Fourth)
		return self:constructor(...) or self
	end
	function Fourth:constructor(a)
		self.made = nil
	end
	function Fourth:listed(...)
		local e = { ... }
	end
	on(Fourth, "made")
	local _descriptor = on(Fourth, "listed", {
		value = Fourth.listed,
	})
	if _descriptor then
		Fourth.listed = _descriptor.value
	end
end
return {
	First = First,
	Second = Second,
	Third = Third,
	Fourth = Fourth,
}
