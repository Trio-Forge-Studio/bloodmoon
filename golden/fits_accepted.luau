-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types that TypeScript's own tests take, each in a namespace of its own.
local Boxes = {}
do
	local _container = Boxes
	local function run()
		unbox(b3)
		unbox(b4)
		unbox({
			value = {
				value = {
					value = {
						value = {
							value = {
								value = 5,
							},
						},
					},
				},
			},
		})
	end
	_container.run = run
end
local Unpacked = {}
do
	local function f20(x, y)
		x = y
		y = x
		f20(y, x)
	end
end
local Constrained = {}
do
	local _container = Constrained
	local Foo
	do
		Foo = setmetatable({}, {
			__tostring = function()
				return "Foo"
			end,
		})
		Foo.__index = Foo
		function Foo.new(...)
			local self = setmetatable({}, Foo)
			return self:constructor(...) or self
		end
		function Foo:constructor()
		end
		function Foo:myFunc(arg)
		end
	end
	local Bar
	do
		Bar = setmetatable({}, {
			__tostring = function()
				return "Bar"
			end,
		})
		Bar.__index = Bar
		function Bar.new(...)
			local self = setmetatable({}, Bar)
			return self:constructor(...) or self
		end
		function Bar:constructor()
		end
		function Bar:myFunc(arg)
		end
	end
	local function run()
		local myVar = Bar.new()
	end
	_container.run = run
end
local Distributed = {}
do
	local createDefaultExample = function(x)
		return {
			a = 1,
			x = x,
		}
	end
end
local Meets = {}
do
	local function foo(x)
		if isA(x) then
			local _ = x
		end
		if isB(x) then
			local _ = x
		end
		if isC(x) then
			local _ = x
		end
		if isA(x) or isB(x) then
			local _ = x
		end
		if not (isA(x) or isB(x)) then
			return nil
		end
		local _ = x
	end
	local optionHandlers = {
		one = function(option)
			return option.s
		end,
		two = function(option)
			return tostring(option.x) .. "," .. tostring(option.y)
		end,
	}
	local function handleOption(option)
		local kind = option.kind
		local handler = optionHandlers[kind]
		return handler(option)
	end
end
local Rests = {}
do
	local _container = Rests
	local I
	do
		I = setmetatable({}, {
			__tostring = function()
				return "I"
			end,
		})
		I.__index = I
		function I.new(...)
			local self = setmetatable({}, I)
			return self:constructor(...) or self
		end
		function I:constructor()
		end
		function I:f()
			local w = { 1 }
			local x = { "AAA", 1 }
		end
	end
	local function run()
		local y = { "AAA", 1 }
		local z = { "AAA", 1 }
	end
	_container.run = run
end
local Passed = {}
do
	local _container = Passed
	local function run()
		local h = f(g)
	end
	_container.run = run
end
local Results = {}
do
	local _container = Results
	local function run()
		local res = withTupleLike({ {
			data = "foo",
			onSuccess = function(dataArg)
				local _ = dataArg
			end,
			error = 404,
			onError = function(errorArg)
				local _ = errorArg
			end,
		}, {
			data = true,
			onSuccess = function(dataArg)
				local _ = dataArg
			end,
			error = 500,
			onError = function(errorArg)
				local _ = errorArg
			end,
		} })
	end
	_container.run = run
end
local Fields = {}
do
	local callme
	local Bar
	do
		Bar = setmetatable({}, {
			__tostring = function()
				return "Bar"
			end,
		})
		Bar.__index = Bar
		function Bar.new(...)
			local self = setmetatable({}, Bar)
			return self:constructor(...) or self
		end
		function Bar:constructor()
			self.Value = callme(self).num
			self.Field = callme(self).num
		end
	end
end
local Foos = {}
do
	local callme, Foo
	local Bar
	do
		Bar = setmetatable({}, {
			__tostring = function()
				return "Bar"
			end,
		})
		Bar.__index = Bar
		function Bar.new(...)
			local self = setmetatable({}, Bar)
			return self:constructor(...) or self
		end
		function Bar:constructor()
			self.Value = callme(Foo.new(self)).bar.num
			self.Field = callme(Foo.new(self)).bar.num
		end
	end
	do
		Foo = setmetatable({}, {
			__tostring = function()
				return "Foo"
			end,
		})
		Foo.__index = Foo
		function Foo.new(...)
			local self = setmetatable({}, Foo)
			return self:constructor(...) or self
		end
		function Foo:constructor(bar)
			self.bar = bar
		end
	end
end
local Contexts = {}
do
	local _container = Contexts
	local function goofus(f)
	end
	local function run()
		local result = canYouInferThis(function()
			return {
				a = {
					BLAH = 33,
				},
				b = function(x) end,
			}
		end)
		local _ = result.BLAH
		goofus(function(a)
			return {
				dog = function(self)
					return a
				end,
			}
		end)
		goofus(function(a)
			return {
				dog = function(self)
					return a
				end,
			}
		end)
	end
	_container.run = run
end
return {
	Boxes = Boxes,
	Unpacked = Unpacked,
	Constrained = Constrained,
	Distributed = Distributed,
	Meets = Meets,
	Rests = Rests,
	Passed = Passed,
	Results = Results,
	Fields = Fields,
	Foos = Foos,
	Contexts = Contexts,
}
