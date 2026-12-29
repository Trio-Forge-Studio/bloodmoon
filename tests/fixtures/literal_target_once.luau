-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A literal is read again for each way its call can be meant, also when one of its values has got another type
-- since: each time it is written for the members of a union that its values fit then.
local function use(shape)
	if shape.kind == "a" then
		shape.use(1)
	else
		shape.use("one")
	end
end
local function over(how, last)
	use(how((if type(last) == "number" then "a" else "b")))
	return last
end
local function either(shape, last)
	use(shape)
	return last
end
local function build(all)
	return all
end
local function made(value, all)
	for _, each in { all.one, all.two } do
		if each.on then
			each.tell(each.held)
		else
			local _result = each.tell
			if _result ~= nil then
				_result(false)
			end
		end
	end
	return value
end
local function shapes(kind)
	local byText = over(function(k)
		return {
			kind = k,
			use = function(v)
				return print(string.upper(v))
			end,
		}
	end, "x")
	local byCount = over(function(k)
		return {
			kind = k,
			use = function(v)
				return print(v + 1)
			end,
		}
	end, 1)
	local second = either({
		kind = "b",
		use = function(v)
			return print(#v)
		end,
	}, "last")
	local first = either({
		kind = "a",
		use = function(v)
			return print(v + 1)
		end,
	}, 5)
	local all = build({
		one = {
			kind = "a",
			use = function(v)
				return print(v)
			end,
		},
		two = {
			kind = "b",
			use = function(v)
				return print(v)
			end,
		},
	})
	local some = made(4, {
		one = {
			on = true,
			held = 5,
			tell = function(it)
				return print(it + 1)
			end,
		},
		two = {
			tell = function(it)
				return print(not it)
			end,
		},
	})
	local more = made("t", {
		one = {
			on = true,
			held = "u",
			tell = function(it)
				return print(#it)
			end,
		},
		two = {
			on = false,
			tell = function(it)
				return print(not it)
			end,
		},
	})
	if kind == "a" then
		local shape = {
			kind = kind,
			use = function(v)
				return print(v + 1)
			end,
		}
		shape.use(2)
	else
		local shape = {
			kind = kind,
			use = function(v)
				return print(#v)
			end,
		}
		shape.use("two")
	end
	all.one.use(3)
	all.two.use("three")
	print(byText, byCount, second, first, all.one.kind, some, more)
end
local function run()
	shapes("a")
	shapes("b")
end
return {
	run = run,
}
