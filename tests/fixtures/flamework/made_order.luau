-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata macro
-- Two objects that one generic function returns: sorted by what stands for its type parameter, not by which was made first.
local function lit(x)
	return {
		made = x,
	}
end
local function spread(x)
	local _object = table.clone({
		a = 1,
	})
	setmetatable(_object, nil)
	_object.made = x
	return _object
end
local function nested(x)
	return {
		made = {
			deep = x,
		},
	}
end
local function twice(x)
	return lit(lit(x))
end
local function both(x, y)
	return {
		x = x,
		y = y,
	}
end
local function arrow(x)
	local give = function()
		return {
			made = x,
		}
	end
	return give()
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(x)
		self.x = x
	end
	function Box:shown()
		return {
			made = self.x,
		}
	end
end
local firsts = { lit(1), lit("a"), spread(1), spread("a"), nested(1), twice(1), both("a", 1), arrow(1), Box.new(1):shown() }
local isLit = guard(t.union(t.interface({
	made = t.string,
}), t.interface({
	made = t.number,
})))
local isSpread = guard(t.union(t.interface({
	a = t.number,
	made = t.string,
}), t.interface({
	a = t.number,
	made = t.number,
})))
local isEither = guard(t.optional(t.union(t.interface({
	made = t.string,
}), t.interface({
	made = t.number,
}))))
local isNested = guard(t.union(t.interface({
	made = t.interface({
		deep = t.string,
	}),
}), t.interface({
	made = t.interface({
		deep = t.number,
	}),
})))
local isTwice = guard(t.union(t.interface({
	made = t.interface({
		made = t.string,
	}),
}), t.interface({
	made = t.interface({
		made = t.number,
	}),
})))
local isBoth = guard(t.union(t.interface({
	x = t.string,
	y = t.string,
}), t.interface({
	x = t.string,
	y = t.number,
})))
local isArrow = guard(t.union(t.interface({
	made = t.string,
}), t.interface({
	made = t.number,
})))
local isShown = guard(t.union(t.interface({
	made = t.string,
}), t.interface({
	made = t.number,
})))
local litText = text("{ made: string; } | { made: number; }")
return {
	lit = lit,
	spread = spread,
	nested = nested,
	twice = twice,
	both = both,
	arrow = arrow,
	Box = Box,
	firsts = firsts,
	isLit = isLit,
	isSpread = isSpread,
	isEither = isEither,
	isNested = isNested,
	isTwice = isTwice,
	isBoth = isBoth,
	isArrow = isArrow,
	isShown = isShown,
	litText = litText,
}
