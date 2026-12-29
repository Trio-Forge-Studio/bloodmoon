-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Elements given to a call whose type is what the function around it returns.
local function spread(props)
	return wrap(React.createElement(Box, setmetatable(table.clone(props), nil)))
end
local withMore = function(props)
	local _fn = React.createElement
	local _attributes = {
		b = 1,
	}
	for _k, _v in props do
		_attributes[_k] = _v
	end
	return wrap(_fn(Box, _attributes))
end
local function worked(props, count)
	local _fn = React.createElement
	local _attributes = {
		a = count + 1,
	}
	local _result = props.inner
	if _result ~= nil then
		_result = _result.a
	end
	local _condition = _result
	if _condition == nil then
		_condition = 2
	end
	_attributes.b = _condition
	return join(count, _fn(Box, _attributes))
end
local function nested(props)
	local _fn = React.createElement
	local _condition = props.a ~= nil
	if _condition then
		local _fn_1 = React.createElement
		local _attributes = {}
		local _attribute = props.inner
		if _attribute then
			for _k, _v in _attribute do
				_attributes[_k] = _v
			end
		end
		_condition = _fn_1(Box, _attributes)
	end
	local _result = props.list
	if _result ~= nil then
		local _arg0 = function(item)
			return React.createElement(Box, {
				a = item,
			})
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_result)
		for _k, _v in _result do
			_newValue[_k] = _arg0(_v, _k - 1, _result)
		end
		-- ▲ ReadonlyArray.map ▲
		_result = _newValue
	end
	return wrap(_fn(Box, nil, _condition, _result))
end
local function made(list)
	local _arg0 = function(item)
		local _fn = React.createElement
		local _attributes = {
			a = if item > 1 then item else nil,
		}
		for _k, _v in {
			b = item,
		} do
			_attributes[_k] = _v
		end
		return wrap(_fn(Box, _attributes))
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function either(props, flag)
	local _result
	if flag then
		_result = wrap(React.createElement(React.Fragment, nil, React.createElement(Box, setmetatable(table.clone(props), nil))))
	else
		local _fn = React.createElement
		local _class
		do
			_class = setmetatable({}, {
				__tostring = function()
					return "Anonymous"
				end,
			})
			_class.__index = _class
			function _class.new(...)
				local self = setmetatable({}, _class)
				return self:constructor(...) or self
			end
			function _class:constructor()
			end
			function _class:read()
				return props.a
			end
		end
		_result = join(_fn(Box, {
			a = _class,
		}))
	end
	return _result
end
return {
	spread = spread,
	worked = worked,
	nested = nested,
	made = made,
	either = either,
	withMore = withMore,
}
