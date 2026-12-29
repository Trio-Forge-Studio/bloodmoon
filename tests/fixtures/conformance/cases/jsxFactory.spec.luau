-- CASE 28
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx React.createElement
-- @jsxFrag Fragment
local function first(_tag, props, child)
	if child == nil then
		child = 0
	end
	return if props then props.value + child else 0
end
local function second()
	return 99
end
local Fragment = function()
	return 0
end
local React = {
	createElement = first,
}
local function test()
	do
		local alias = React
		local function swap()
			alias.createElement = second
			return 1
		end
		local n = 2
		local _fn = React.createElement
		local _exp = {
			value = swap(),
		}
		local _original = n
		n += 1
		local current = _fn("box", _exp, _original)
		local following = React.createElement("box", {
			value = 0,
		})
		React.createElement = first
		expect(current).to.equal(3)
		expect(following).to.equal(99)
		expect(n).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 45
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx React.createElement
-- @jsxFrag Fragment
local function first(_tag, props, child)
	if child == nil then
		child = 0
	end
	return if props then props.value + child else 0
end
local function second()
	return 99
end
local Fragment = function()
	return 0
end
local React = {
	createElement = first,
}
local function test()
	do
		local n = 2
		local function swap()
			React.createElement = second
			return 1
		end
		local _fn = React.createElement
		local _exp = swap()
		local _original = n
		n += 1
		local element = _fn(Fragment, nil, _exp == _original)
		React.createElement = first
		expect(element).to.equal(0)
		expect(n).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 58
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx React.createElement
-- @jsxFrag Fragment
local function first(_tag, props, child)
	if child == nil then
		child = 0
	end
	return if props then props.value + child else 0
end
local function second()
	return 99
end
local Fragment = function()
	return 0
end
local React = {
	createElement = first,
}
local function test()
	do
		local n = 2
		local original = React
		React = setmetatable({}, {
			__index = function()
				return if n == 2 then first else second
			end,
		})
		local _fn = React.createElement
		local _original = n
		n += 1
		local element = _fn("box", {
			value = 1,
		}, _original)
		React = original
		expect(element).to.equal(3)
		expect(n).to.equal(3)
	end
end
return {
	test = test,
}
