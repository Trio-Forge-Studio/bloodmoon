-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is left of a union after a test, and what `in` adds to a type that says nothing of a member.
local function area(shape)
	if type(shape) == "string" then
		return #shape
	end
	if shape.kind == "none" then
		return 0
	end
	local left = shape
	return if left.kind == "circle" then left.r * 3 else left.side * left.side
end
local function mark(grade)
	if grade == nil then
		return "none"
	end
	repeat
		if grade == "c" then
			return "low"
		end
		do
			local high = grade
			return `high {high}`
		end
	until true
end
local function extra(value)
	if value.tags ~= nil then
		local tags = value.tags
		local _object = table.clone(value)
		setmetatable(_object, nil)
		_object.seen = true
		local copy = _object
		if type(value.tags) == "table" and type(tags) == "table" then
			return `{value.name} {#tags} {copy.seen}`
		end
		if type(copy.tags) == "string" then
			return `{value.name} {#copy.tags}`
		end
	end
	return value.name
end
local function both(value)
	if value.x ~= nil and value.y ~= nil then
		return if type(value.x) == "number" and type(value.y) == "number" then value.x + value.y else -1
	end
	return 0
end
local function every()
	return { area("four"), area({
		kind = "none",
	}), area({
		kind = "circle",
		r = 2,
	}), area({
		kind = "square",
		side = 3,
	}), mark(nil), mark("c"), mark("a"), extra({
		name = "plain",
	}), extra({
		name = "list",
		tags = { 1, 2 },
	}), extra({
		name = "text",
		tags = "abc",
	}), both({
		x = 1,
		y = 2,
	}), both({
		x = 1,
		y = "2",
	}), both({
		x = 1,
	}) }
end
return {
	area = area,
	mark = mark,
	extra = extra,
	both = both,
	every = every,
}
