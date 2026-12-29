-- What the elements of `bloodmoon/ui` need while the game runs. The compiler calls it: no program imports it. It only declares functions,
-- as every module of the library. After a change, run `node packages/library/write.mjs`.
local core = require(script.Parent.Parent.state)

-- Runs `run` now, and again when something alive that it read has changed, until the piece around it ends. What read nothing alive is not
-- kept. So an element can also be made where no piece is, in a function that a button calls, unless it follows something: nobody would end that.
local function follow(run)
	local scope = core.current()
	if scope and not scope.isListener and (scope.seq or not scope.fn) then
		core.effect(run)
		return
	end
	local stop, own = core.scope(function()
		core.effect(run)
	end, nil, true)
	if own.owned and #own.owned > 0 then
		stop()
		error("something in this element goes on after this, as with a value that can change, but nothing here would ever end that: make the element in a component", 3)
	end
end

-- Follows what a word such as `corner` is given: `make` makes the instance that it stands for, or nothing.
local function part(make)
	local last = nil
	follow(function()
		local new = make()
		if last then
			last:Destroy()
		end
		last = new
	end)
end

-- Goes over the props of a component: those that stay, then those that can change.
local function eachProp(self)
	local meta = getmetatable(self)
	local fixed, names = meta.fixed, string.split(meta.names, ",")
	local key, at = nil, 0
	return function()
		if at == 0 then
			local value
			key, value = next(fixed, key)
			if key ~= nil then
				return key, value
			end
		end
		while at < #names do
			at += 1
			local value = self[names[at]]
			if value ~= nil then
				return names[at], value
			end
		end
		return nil
	end
end

local function cannotSet(_, key)
	error(`the prop "{key}" belongs to whoever uses the component, so it cannot be set in it`, 2)
end

-- What a component gets when some of its props can change: `fixed` has the others, and `read` gives those in `names`, with commas between them.
-- It is no table, so that what is made for tables fails instead of leaving out what can change.
local function props(fixed, names, read)
	local self = newproxy(true)
	local meta = getmetatable(self)
	meta.__index = setmetatable(fixed, { __index = read })
	meta.__iter, meta.__newindex, meta.fixed, meta.names = eachProp, cannotSet, fixed, names
	return self
end

-- A default that a component's props have for a name: worked out when somebody asks, and again when what it read has changed. All who ask get the same.
local function shared(run)
	local node = core.derived(run)
	return function()
		return core.value(node)
	end
end
