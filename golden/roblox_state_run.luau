-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `roblox_state` without what only a screen knows, so that it can run.
local State
do
	State = setmetatable({}, {
		__tostring = function()
			return "State"
		end,
	})
	State.__index = State
	function State.new(...)
		local self = setmetatable({}, State)
		return self:constructor(...) or self
	end
	function State:constructor(value)
		self.value = value
		self.listeners = {}
	end
	function State:get()
		return self.value
	end
	function State:set(given)
		local old = self.value
		self.value = if type(given) == "function" then given(old) else given
		if old ~= self.value then
			for f in self.listeners do
				task.defer(f, self.value, old)
			end
		end
	end
	function State:subscribe(f)
		self.listeners[f] = true
		return function()
			self.listeners[f] = nil
		end
	end
	function State:map(f)
		local s = State.new(f(self.value))
		self:subscribe(function(v)
			return s:set(function()
				return f(v)
			end)
		end)
		return s
	end
end
local function combine(sources, f)
	local read = function()
		local out = {}
		for k, s in pairs(sources) do
			out[k] = s:get()
		end
		return f(out)
	end
	local out = State.new(read())
	for _, s in pairs(sources) do
		s:subscribe(function()
			return out:set(read)
		end)
	end
	return out
end
local function property(i, k)
	local s = State.new(i[k])
	i:GetPropertyChangedSignal(k):Connect(function()
		return s:set(function()
			return i[k]
		end)
	end)
	return s
end
local function bind(i, props)
	for k, v in pairs(props) do
		if type(v) == "table" and v.subscribe ~= nil then
			local s = v
			i[k] = s:get()
			s:subscribe(function(x)
				i[k] = x
			end)
		else
			i[k] = v
		end
	end
	return i
end
local coins = State.new(5)
local name = State.new(nil)
local label = bind(Instance.new("TextLabel"), {
	Text = combine({
		coins = coins,
		name = name,
	}, function(_param)
		local c = _param.coins
		local n = _param.name
		local _condition = n
		if _condition == nil then
			_condition = "?"
		end
		return `{_condition}: {c}`
	end),
	TextColor3 = coins:map(function(c)
		return if c > 0 then Color3.new(0, 1, 0) else Color3.new(1, 0, 0)
	end),
	Size = UDim2.fromOffset(1, 2),
})
coins:set(function(c)
	return c + 1
end)
coins:set(3)
name:set("ada")
property(label, "Text"):subscribe(function(v, o)
	return print(`{o} is {v}`)
end)
print(string.upper(label.Text), label.TextColor3.R, label.Size.X.Offset)
task.wait(1)
print(string.upper(label.Text), label.TextColor3.R)
coins:set(0)
task.wait(1)
print(label.Text, label.TextColor3.R)
return nil
