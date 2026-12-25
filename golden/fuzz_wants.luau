-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What the parameters of callbacks are when the call around them works its types out. A function
-- whose return type is not read yet settles nothing, and a default is read as the context has it.
local function pipe(v)
	return {
		to = function(self, back)
			return pipe(back(v))
		end,
		get = function(self)
			return v
		end,
	}
end
local function take(on)
	print((on(nil)), (on(function(y)
		return y
	end)))
end
local function takeString(on)
	print((on(nil)), (on(function(y)
		return #y
	end)))
end
local function shape(spec)
	print(spec.is)
end
local added = pipe(function(y)
	return y
end):to(function(v)
	return 1
end):to(function(v)
	return v + 1
end)
local joined = pipe({
	f = function()
		return 1
	end,
}):to(function(v)
	return `{v.f()}`
end):to(function(v)
	return v .. tostring(1)
end):to(function(v)
	return if v ~= "" and v then #v else 0
end):get()
local p = pipe({ function()
	return 1
end })
local tested = p:to(function(v)
	return #v
end):to(function(v)
	return if v ~= 0 and v == v and v then 1 else 2
end)
local f = function(y)
	return y
end
local listed = pipe(f):to(function(v)
	return { v(1) }
end):to(function(v)
	return #v + v[1]
end)
take(function(v)
	if v == nil then
		v = function(y)
			return y + 1
		end
	end
	return v(1)
end)
take(function(v)
	if v == nil then
		v = function(y)
			return if y ~= 0 and y == y and y then 1 else 2
		end
	end
	return v(1)
end)
takeString(function(v)
	if v == nil then
		v = function(y)
			return if y ~= "" and y then #y else 0
		end
	end
	return v("a")
end)
shape({
	is = "fun",
	on = function(v)
		if v == nil then
			v = function(y)
				return if y ~= 0 and y == y and y then 1 else 2
			end
		end
		return v(1)
	end,
})
local function unasked()
	return each({
		a = {
			init = "a",
			on = function(v)
				if v == nil then
					v = "b"
				end
				return v .. tostring(1)
			end,
		},
		b = {
			init = 1,
			on = function(v)
				if v == nil then
					v = 2
				end
				return if v ~= 0 and v == v and v then 1 else 2
			end,
		},
	})
end
local alone = function(v, w)
	if v == nil then
		v = function(y)
			return y
		end
	end
	if w == nil then
		w = v(1)
	end
	return if w ~= 0 and w == w and w then 1 else 2
end
local called = alone() + alone(function(y)
	return y + 1
end)
local holder = {
	step = function(self, by)
		if by == nil then
			by = 1
		end
		return if by ~= 0 and by == by and by then by + 1 else 0
	end,
	wide = function(v)
		if v == nil then
			v = { 1, 2 }
		end
		return #v
	end,
}
print(holder:step(), holder.wide(), called, listed:get(), tested:get(), joined, added:get())
return {
	unasked = unasked,
	added = added,
	joined = joined,
	tested = tested,
	listed = listed,
	called = called,
	holder = holder,
}
