-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions whose parameters a call learns from what is around them: intersections with a type
-- parameter, conditional types, and overloads named by numbers.
local function draw(i)
	local children = (i.props).children
	return if children then children({
		x = 2,
	}) else "none"
end
local function named(props)
	local _condition = props.key
	if _condition == nil then
		_condition = "no key"
	end
	local _result = props.children
	if _result ~= nil then
		_result = _result({
			x = 3,
		})
	end
	local _condition_1 = _result
	if _condition_1 == nil then
		_condition_1 = "none"
	end
	return `{_condition}:{_condition_1}`
end
local function each(whole, parts)
	local out = { whole.part(1) }
	for _, part in parts do
		table.insert(out, part(#out + 1))
	end
	return out
end
local function over(defs)
	return {
		bind = function(ask)
			local asked = ask
			return { asked[0]({ "a", 1 }), asked[1]({ "a", true, 1 }) }
		end,
	}
end
local function kept(x)
	return x
end
local function run()
	local one = kept(function()
		return 1
	end)
	local deep = kept(function()
		return function()
			return "s"
		end
	end)
	local _array = { draw({
		props = {
			children = function(_param)
				local x = _param.x
				return `{x + 1}`
			end,
		},
	}), draw({
		props = {
			children = function(i)
				return `{i.x * 10}`
			end,
		},
	}), named({
		children = function(i)
			return `{i.x + 1}`
		end,
		key = "k",
	}), named({
		children = function(_param)
			local x = _param.x
			return `{x - 1}`
		end,
	}) }
	local _length = #_array
	local _array_1 = each({
		part = function(n)
			return `{n}`
		end,
	}, { function(n)
		return `{n + 10}`
	end, function(n)
		return `{n * 2}`
	end })
	local _Length = #_array_1
	table.move(_array_1, 1, _Length, _length + 1, _array)
	_length += _Length
	_array[_length + 1] = over({
		[0] = function(self, a, b)
			return a
		end,
		[1] = function(self, a, c, b)
			return a
		end,
	}).bind({
		[0] = function(_param)
			local a = _param[1]
			local b = _param[2]
			return a == "a" and b == 1
		end,
		[1] = function(_param)
			local b = _param[2]
			local c = _param[3]
			return b == true and c == 1
		end,
	})
	_array[_length + 2] = one()
	_array[_length + 3] = deep()()
	return _array
end
return {
	run = run,
}
