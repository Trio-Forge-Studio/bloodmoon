-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Type arguments that are left out, because their parameters have defaults.
local made = if make("x", {
	data = {
		a = 1,
	},
}) then 1 else 2
-- Of overloads, the first whose bounds the type arguments fit.
local sums = { #remote()(1), remote()() + 1, remote()("y") + 2 }
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor(one, more)
		self.one = one
		self.more = more
	end
end
local Numbers
do
	local super = Holder
	Numbers = setmetatable({}, {
		__tostring = function()
			return "Numbers"
		end,
		__index = super,
	})
	Numbers.__index = Numbers
	function Numbers.new(...)
		local self = setmetatable({}, Numbers)
		return self:constructor(...) or self
	end
	function Numbers:constructor(...)
		super.constructor(self, ...)
	end
end
local total = #Numbers.new(1, { 2, 3 }).more + #Holder.new("a", { "b" }).more
-- An interface that merges with a class may add type parameters.
local props = function(part)
	return #use(part)
end
-- A type that holds a list of itself.
local function count(kids)
	local left = kids
	if type(left) == "string" then
		return #left
	end
	local sum = 0
	for _, kid in left do
		sum += count(kid)
	end
	return sum
end
local function keep(value, change)
	return change(value)
end
local kept = function(kids)
	return count(keep(kids, function(k)
		return { k, k }
	end))
end
return {
	count = count,
	made = made,
	sums = sums,
	total = total,
	props = props,
	kept = kept,
}
