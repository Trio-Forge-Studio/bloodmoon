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

-- Goes over the props of a component: those in the table, then those that can change.
local function eachProp(self)
	local key, names, at = nil, nil, 0
	return function()
		if not names then
			local value
			key, value = next(self, key)
			if key ~= nil then
				return key, value
			end
			names = string.split(getmetatable(self).names, ",")
		end
		while at < #names do
			at += 1
			local name = names[at]
			local value = self[name]
			if value ~= nil and rawget(self, name) == nil then
				return name, value
			end
		end
		return nil
	end
end

-- What a component gets when some of its props can change: `fixed` has the others, and `read` gives those in `names`, with commas between them.
local function props(fixed, names, read)
	local meta = { __index = read, __iter = eachProp, names = names, __metatable = false }
	-- `table.clone` would leave out what can change without a word. With this it is an error.
	meta.__metatable = meta
	return setmetatable(fixed, meta)
end
