-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The defaults and the patterns of a generator's parameters run at the call, and its body with the first `next()`.
local said = {}
local rolls = 0
local roll = function()
	table.insert(said, "rolled")
	rolls += 1
	return rolls
end
local function loot(id)
	return TS.generator(function()
		if id == nil then
			rolls += 1
			id = rolls
		end
		table.insert(said, "starts")
		coroutine.yield(id)
	end)
end
local function counted()
	local first, second = loot(), loot()
	rolls = 10
	local later = loot(5)
	return { second.next().value, first.next().value, later.next().value }
end
-- What a pattern takes out can change before the first `next()`.
local function parts(_param, _param_1)
	return TS.generator(function()
		local a = _param.a
		local b = _param.b
		if b == nil then
			b = roll()
		end
		local first = _param_1[1]
		local second = _param_1[2]
		if second == nil then
			second = a
		end
		table.insert(said, "parts")
		coroutine.yield(a)
		coroutine.yield(b)
		coroutine.yield(first + second)
	end)
end
local function taken()
	local from, list = {
		a = 1,
	}, { 2 }
	local made = parts(from, list)
	from.a = 100
	list[1] = 200
	table.insert(said, "made")
	return { made.next().value, made.next().value, made.next().value }
end
local Bag
do
	Bag = setmetatable({}, {
		__tostring = function()
			return "Bag"
		end,
	})
	Bag.__index = Bag
	function Bag.new(...)
		local self = setmetatable({}, Bag)
		return self:constructor(...) or self
	end
	function Bag:constructor()
		self.count = 1
	end
	function Bag:items(from)
		return TS.generator(function()
			if from == nil then
				from = self.count
			end
			coroutine.yield(from)
		end)
	end
	function Bag:of(size, more)
		return TS.generator(function()
			if more == nil then
				more = roll()
			end
			coroutine.yield(size + more)
		end)
	end
end
local function methods()
	local bag = Bag.new()
	local items = bag:items()
	bag.count = 7
	local own = {
		all = function(self, n)
			return TS.generator(function()
				if n == nil then
					n = bag.count
				end
				coroutine.yield(n)
			end)
		end,
	}
	local all = own:all()
	bag.count = 8
	local of = Bag:of(1)
	table.insert(said, "before")
	return { items.next().value, all.next().value, of.next().value }
end
-- One default that shows takes the others along, in their order.
local function ordered()
	local log = {}
	local make = function(a, b, c)
		return TS.generator(function()
			if a == nil then
				a = 1
			end
			if b == nil then
				table.insert(log, "b")
				b = #log
			end
			if c == nil then
				c = a + b
			end
			table.insert(log, "body")
			coroutine.yield(c)
		end)
	end
	local made = make()
	table.insert(log, "called")
	return `{made.next().value} {table.concat(log, " ")}`
end
-- An error comes at the call too.
local function broken(way)
	local may = function()
		if way < 0 then
			error({ "no" })
		end
		return way
	end
	local function once(n)
		return TS.generator(function()
			if n == nil then
				n = may()
			end
			coroutine.yield(n)
		end)
	end
	local _exitType, _returns = TS.try(function()
		local made = once()
		return TS.TRY_RETURN, table.pack(`made {made.next().value}`)
	end, function(e)
		return TS.TRY_RETURN, table.pack(`thrown {e[1]}`)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
-- Nobody can see when these run.
local start = 3
local function steady(n, from, list, read)
	return TS.generator(function()
		if n == nil then
			n = 1
		end
		if from == nil then
			from = start
		end
		if list == nil then
			list = {}
		end
		if read == nil then
			read = function()
				return rolls
			end
		end
		coroutine.yield(n + from + #list + read())
	end)
end
local function unseen()
	local made = steady()
	rolls = 20
	return made.next().value
end
local function all()
	return table.concat(said, " ")
end
return {
	counted = counted,
	taken = taken,
	methods = methods,
	ordered = ordered,
	broken = broken,
	unseen = unseen,
	all = all,
}
