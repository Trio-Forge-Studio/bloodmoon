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
