-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function with properties in a list, used above the line that gives it them. `map<U>` needs a name for its `U` that is not in the
-- type of the list, and that property is not read yet.
local step
local Runner
do
	Runner = setmetatable({}, {
		__tostring = function()
			return "Runner"
		end,
	})
	Runner.__index = Runner
	function Runner.new(...)
		local self = setmetatable({}, Runner)
		return self:constructor(...) or self
	end
	function Runner:constructor()
	end
	function Runner:total()
		local _exp = { step }
		local _arg0 = function(sum, s)
			return sum + s()
		end
		-- ▼ ReadonlyArray.reduce ▼
		local _result = 0
		for _i = 1, #_exp do
			_result = _arg0(_result, _exp[_i], _i - 1, _exp)
		end
		-- ▲ ReadonlyArray.reduce ▲
		return _result
	end
	function Runner:orders()
		local _exp = { step, step }
		local _arg0 = function(s)
			return s.order
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue
	end
	function Runner:late()
		local all = { step }
		table.insert(all, step)
		local _arg0 = function(s)
			return s() > 0
		end
		-- ▼ ReadonlyArray.filter ▼
		local _newValue = {}
		local _length = 0
		for _k, _v in all do
			if _arg0(_v, _k - 1, all) == true then
				_length += 1
				_newValue[_length] = _v
			end
		end
		-- ▲ ReadonlyArray.filter ▲
		local _arg0_1 = function(s)
			return s.label(s.order)
		end
		-- ▼ ReadonlyArray.mapFiltered ▼
		local _newValue_1 = {}
		local _length_1 = 0
		for _k, _v in _newValue do
			local _result = _arg0_1(_v, _k - 1, _newValue)
			if _result ~= nil then
				_length_1 += 1
				_newValue_1[_length_1] = _result
			end
		end
		-- ▲ ReadonlyArray.mapFiltered ▲
		return _newValue_1
	end
	function Runner:first()
		local _exp = { step }
		local _arg0 = function(s)
			return s.order > 0
		end
		-- ▼ ReadonlyArray.find ▼
		local _result
		for _i, _v in _exp do
			if _arg0(_v, _i - 1, _exp) == true then
				_result = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		local _result_1 = _result
		if _result_1 ~= nil then
			_result_1 = _result_1.order
		end
		return _result_1
	end
end
function step()
	return 4
end
step.order = 7
step.label = function(n)
	return `step {n}`
end
local other
local arrow = function()
	local _exp = { other }
	local _arg0 = function(o)
		return o.word .. tostring(o(1))
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, ", ")
end
other = function(n)
	return n + 1
end
other.word = "other"
local function apply(list, f)
	local _arg0 = function(x)
		return f(x)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local inner
local function nested()
	return apply({ inner }, function(g)
		local _exp = { g }
		local _arg0 = function(h)
			local _exp_1 = { h, g }
			local _arg0_1 = function(i)
				return i.held + h.held + g()
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue = table.create(#_exp_1)
			for _k, _v in _exp_1 do
				_newValue[_k] = _arg0_1(_v, _k - 1, _exp_1)
			end
			-- ▲ ReadonlyArray.map ▲
			return _newValue
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue
	end)
end
function inner()
	return 1
end
inner.held = 2
-- What the property holds has the type parameter of the function around it, `T`, and `map` in `map` in `map` keeps the three apart.
local function around(x, y)
	local keep
	local _exp = { keep }
	local _arg0 = function(k)
		local _exp_1 = { k.of(x) }
		local _arg0_1 = function(xs)
			local _arg0_2 = function(v)
				return { v, k.held, y }
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue = table.create(#xs)
			for _k, _v in xs do
				_newValue[_k] = _arg0_2(_v, _k - 1, xs)
			end
			-- ▲ ReadonlyArray.map ▲
			return _newValue
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue[_k] = _arg0_1(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	local all = _newValue
	function keep()
		return x
	end
	keep.of = function(more)
		return { more, x }
	end
	keep.held = y
	return all
end
local runner = Runner.new()
print(runner:total(), table.concat(runner:orders(), ", "), table.concat(runner:late(), ", "), (runner:first()))
print(arrow(), table.concat(nested()[1][1], ", "))
for _, v in around("a", "b")[1][1] do
	print(table.concat(v, ", "))
end
for _, v in around(1, 2)[1][1] do
	print(v[1] + v[2] + v[3])
end
return nil
