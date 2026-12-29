-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Generic code as games have it: reducers, stores and records that may lack any key.
local function createReducer(initial, handlers)
	return function(state, action)
		if state == nil then
			state = initial
		end
		local f = handlers[action.type]
		return if f then f(state, action.payload) else state
	end
end
local function starting(initial, step)
	return function(state)
		if state == nil then
			state = initial
		end
		return step(state)
	end
end
local Listeners
do
	Listeners = setmetatable({}, {
		__tostring = function()
			return "Listeners"
		end,
	})
	Listeners.__index = Listeners
	function Listeners.new(...)
		local self = setmetatable({}, Listeners)
		return self:constructor(...) or self
	end
	function Listeners:constructor()
		self.held = {}
		self.names = {}
	end
	function Listeners:on(key, f)
		local _exp = self.held
		local _value = _exp[key]
		if _value == nil then
			_value = {}
			_exp[key] = _value
		end
		local list = _value
		table.insert(list, f)
		return #list
	end
	function Listeners:fire(key, ...)
		local args = { ... }
		local _result = self.held[key]
		if _result ~= nil then
			local _arg0 = function(f)
				return f(unpack(args))
			end
			for _k, _v in _result do
				_arg0(_v, _k - 1, _result)
			end
		end
	end
end
local function reducers()
	local counter = createReducer(1, {
		add = function(s, n)
			return s + n
		end,
		reset = function()
			return 0
		end,
		name = function(s, n)
			return s + #n
		end,
	})
	local after = starting(5, function(s)
		return s + 1
	end)
	return { counter(nil, {
		type = "add",
		payload = 2,
	}), counter(4, {
		type = "name",
		payload = "abc",
	}), counter(4, {
		type = "reset",
		payload = nil,
	}), after(nil), after(1) }
end
local function listeners()
	local out = {}
	local all = Listeners.new()
	table.insert(out, `{all:on("join", function(name, n)
		table.insert(out, name .. tostring(n))
		return #out
	end)}`)
	all.names.tick = "Tick"
	all:fire("join", "a", 1)
	all:fire("tick")
	local _condition = all.names.tick
	if _condition == nil then
		_condition = "none"
	end
	table.insert(out, _condition)
	return out
end
local Square
do
	Square = setmetatable({}, {
		__tostring = function()
			return "Square"
		end,
	})
	Square.__index = Square
	function Square.new(...)
		local self = setmetatable({}, Square)
		return self:constructor(...) or self
	end
	function Square:constructor(side)
		self.side = side
	end
	function Square:area()
		return self.side * self.side
	end
end
local Label
do
	Label = setmetatable({}, {
		__tostring = function()
			return "Label"
		end,
	})
	Label.__index = Label
	function Label.new(...)
		local self = setmetatable({}, Label)
		return self:constructor(...) or self
	end
	function Label:constructor(text, times)
		if times == nil then
			times = 1
		end
		self.text = text
		self.times = times
	end
	function Label:area()
		return #self.text * self.times
	end
end
local shapes = {
	square = Square,
	label = Label,
}
local function create(kind, ...)
	local rest = { ... }
	local make = shapes[kind]
	return make.new(unpack(rest))
end
local handlers = {
	hit = function(event)
		return `hit {event.damage}`
	end,
	say = function(event)
		return `say {event.text}`
	end,
}
local verbs = {
	add = function(a, b)
		return a + b
	end,
	size = function(text)
		return #text
	end,
}
local function send(verb, ...)
	local rest = { ... }
	return verbs[verb](unpack(rest))
end
local function renamed()
	return { create("square", 3):area(), create("label", "abc"):area(), create("label", "abc", 2):area(), send("add", 1, 2), send("size", "four"), handlers.hit({
		kind = "hit",
		damage = 3,
	}), handlers.say({
		kind = "say",
		text = "hello",
	}) }
end
return {
	reducers = reducers,
	listeners = listeners,
	renamed = renamed,
}
