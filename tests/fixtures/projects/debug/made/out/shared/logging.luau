-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Before the first.
print('[src/shared/logging.ts:4]', "hello", 1, { 2 })
print('[src/shared/logging.ts:5]')
warn('[src/shared/logging.ts:6]', "careful", unpack({ "a", "b" }))
local function check(x, why)
	if why == nil then
		why = "none"
	end
	-- A comment of the statement.
	assert(x ~= nil, `{'[src/shared/logging.ts:10]'} {"x !== undefined"}: {"no x"}`)
	assert(x > 1, `{'[src/shared/logging.ts:11]'} {"x > 1"}: Assertion failed!`)
	assert(why ~= "" and why, `{'[src/shared/logging.ts:12]'} {"why"}: {`because {why}`}`)
	assert((x + 1) * 2 == 4, `{'[src/shared/logging.ts:13]'} {"(x + 1) * 2 === 4"}: {if why == "none" then "a" else "b"}`)
	assert("it's \"quoted\" \\ `${why}`" ~= why, `{'[src/shared/logging.ts:14]'} {"\"it's \\\"quoted\\\" \\\\ `${why}`\" !== why"}: Assertion failed!`)
	if x == 3 then
		error('[src/shared/logging.ts:15]' .. "three")
	end
	if x == 4 then
		error('[src/shared/logging.ts:16]' .. "four", 2)
	end
	if x == 5 then
		error('[src/shared/logging.ts:17]' .. (why .. "!" .. "?"), 2)
	end
	if x == 6 then
		error('[src/shared/logging.ts:18]' .. (if why == "none" then "a" else "b"))
	end
	if x == 7 then
		error('[src/shared/logging.ts:19]' .. `t{x}`)
	end
	if x == 8 then
		error('[src/shared/logging.ts:20]' .. why)
	end
	if x == 9 then
		local _condition = why
		if _condition == nil then
			_condition = "d"
		end
		error('[src/shared/logging.ts:21]' .. _condition)
	end
	if x == 10 then
		error('[src/shared/logging.ts:22]' .. "a" .. "b")
	end
	return x
end
local later = function()
	return print('[src/shared/logging.ts:26]', "later", check(3))
end
local Shop
do
	Shop = setmetatable({}, {
		__tostring = function()
			return "Shop"
		end,
	})
	Shop.__index = Shop
	function Shop.new(...)
		local self = setmetatable({}, Shop)
		return self:constructor(...) or self
	end
	function Shop:constructor()
		self.items = {}
	end
	function Shop:add(item)
		print('[src/shared/logging.ts:31]', "adding", item)
		table.insert(self.items, item)
		local _exp = self.items
		local _arg0 = function(i)
			warn('[src/shared/logging.ts:36]', i)
			return i
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		print('[src/shared/logging.ts:36]', "nested", _newValue)
	end
end
Shop.new():add("it's")
return {
	check = check,
	later = later,
}
