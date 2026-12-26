-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function that is given an assertion, and a `this` that comes from what the function is given to.
local check = function()
	return 1
end
check.text = function(v)
	if v == 0 then
		error("no text")
	end
end
check.fail = function()
	error("failed")
end
local function size(v)
	check.text(v)
	return #v + check()
end
local function either(b)
	local s
	if b then
		s = "a"
	else
		check.fail()
	end
	return s
end
local function inside(v)
	local function own()
	end
	own.text = function(x) end
	own.text(v)
	return #v
end
local function give(cb)
	return cb ~= nil
end
local function given(v)
	return give(function(self)
		local later = function()
			self:sure(v)
			return #v
		end
		if v == nil then
			self:stop()
		end
		return #v + later()
	end)
end
return {
	size = size,
	either = either,
	inside = inside,
	given = given,
}
