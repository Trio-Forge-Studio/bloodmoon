-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions with properties of their own, which assignments next to them declare. Luau cannot index
-- a function, so this only runs where it is never reached: roblox-ts writes it all the same.
local function area(w, h)
	area.calls += 1
	return w * h * area.scale
end
area.scale = 2
area.calls = 0
area.describe = function(unit)
	return `{area.calls} {unit}`
end
area["quoted name"] = "q"
local View
View = function(props)
	local _condition = props.label
	if _condition == nil then
		_condition = View.defaultProps.label
	end
	return `{_condition}:{props.size}`
end
View.defaultProps = {
	label = "none",
}
View.displayName = "View"
local tagged
tagged = function()
	return tagged.tag
end
tagged.tag = "a"
tagged.onDone = function(after)
	return after(3)
end
local function memo(n)
	local hit = memo.cache[n]
	if hit ~= nil then
		return hit
	end
	memo.misses += 1
	memo.cache[n] = n * 2
	return memo.cache[n]
end
memo.cache = {}
memo.misses = 0
local function holder(value)
	local inner
	inner = function()
		return inner.held
	end
	inner.held = value
	inner.list = { value }
	return inner
end
local own = function()
	return 1
end
own.free = function(n)
	return n + 1
end
own.bound = function(self, n)
	return self() + n
end
own.loose = function(n)
	return self() + n
end
local Space = {}
do
	local _container = Space
	local function inside()
		return inside.count
	end
	_container.inside = inside
	inside.count = 5
	local arrow = function()
		return 1
	end
	_container.arrow = arrow
	arrow.deep = {
		value = 1,
	}
end
local function run()
	local out = {}
	local _arg0 = area(2, 3)
	local _arg1 = area.calls
	local _arg2 = area.describe("times")
	local _arg3 = area["quoted name"]
	-- ▼ Array.push ▼
	table.insert(out, _arg0)
	table.insert(out, _arg1)
	table.insert(out, _arg2)
	table.insert(out, _arg3)
	-- ▲ Array.push ▲
	local _arg0_1 = View({
		size = 1,
	})
	local _arg1_1 = View({
		size = 2,
		label = "b",
	})
	local _arg2_1 = View.displayName
	-- ▼ Array.push ▼
	table.insert(out, _arg0_1)
	table.insert(out, _arg1_1)
	table.insert(out, _arg2_1)
	-- ▲ Array.push ▲
	local done = 0
	local _result = tagged.onDone
	if _result ~= nil then
		_result(function(n)
			done = n
			return done
		end)
	end
	-- ▼ Array.push ▼
	table.insert(out, tagged())
	table.insert(out, done)
	-- ▲ Array.push ▲
	local _arg0_2 = memo(4)
	local _arg1_2 = memo(4)
	local _arg2_2 = memo.misses
	-- ▼ Array.push ▼
	table.insert(out, _arg0_2)
	table.insert(out, _arg1_2)
	table.insert(out, _arg2_2)
	-- ▲ Array.push ▲
	local held = holder("x")
	table.insert(held.list, "y")
	local _arg0_3 = held()
	local _arg1_3 = #held.list
	-- ▼ Array.push ▼
	table.insert(out, _arg0_3)
	table.insert(out, _arg1_3)
	-- ▲ Array.push ▲
	local _arg0_4 = own.free(1)
	local _arg1_4 = own:bound(2)
	local _arg2_3 = own.loose(3)
	-- ▼ Array.push ▼
	table.insert(out, _arg0_4)
	table.insert(out, _arg1_4)
	table.insert(out, _arg2_3)
	-- ▲ Array.push ▲
	local _arg0_5 = Space.inside()
	local _arg1_5 = Space.arrow.deep.value
	-- ▼ Array.push ▼
	table.insert(out, _arg0_5)
	table.insert(out, _arg1_5)
	-- ▲ Array.push ▲
	return out
end
return {
	area = area,
	run = run,
	View = View,
}
