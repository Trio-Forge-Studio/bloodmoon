-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An element in what a function returns, whose type is asked for before the element is read.
local function first()
	local _fn = React.createElement
	local _arg0 = function(name)
		return React.createElement("frame", {
			size = #name,
		})
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#names)
	for _k, _v in names do
		_newValue[_k] = _arg0(_v, _k - 1, names)
	end
	-- ▲ ReadonlyArray.map ▲
	return el(_fn("frame", nil, _newValue), 1)
end
local function second()
	local _fn = React.createElement
	local _arg0 = function(n)
		return #n
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#names)
	for _k, _v in names do
		_newValue[_k] = _arg0(_v, _k - 1, names)
	end
	-- ▲ ReadonlyArray.map ▲
	return el(el(_fn("frame", {
		size = _newValue[1],
	})))
end
local function third()
	local _fn = React.createElement
	local _arg0 = function(name)
		return el(React.createElement("frame", {
			size = #name,
		}))
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#names)
	for _k, _v in names do
		_newValue[_k] = _arg0(_v, _k - 1, names)
	end
	-- ▲ ReadonlyArray.map ▲
	return Held.new(_fn("frame", nil, _newValue))
end
local fourth = function()
	local _fn = React.createElement
	local _arg0 = function(name)
		return React.createElement("frame", {
			size = #name,
		})
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#names)
	for _k, _v in names do
		_newValue[_k] = _arg0(_v, _k - 1, names)
	end
	-- ▲ ReadonlyArray.map ▲
	return same(_fn("frame", nil, _newValue))
end
local fifth = {
	get = function()
		local _object = {}
		local _left = "a"
		local _fn = React.createElement
		local _arg0 = function(name)
			return React.createElement("frame", {
				size = #name,
			})
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#names)
		for _k, _v in names do
			_newValue[_k] = _arg0(_v, _k - 1, names)
		end
		-- ▲ ReadonlyArray.map ▲
		_object[_left] = _fn("frame", nil, _newValue)
		return same(_object)
	end,
}
return {
	first = first,
	second = second,
	third = third,
	fourth = fourth,
	fifth = fifth,
}
