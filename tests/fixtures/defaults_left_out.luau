-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local v = {
		a = {},
	}
	v = {
		a = {
			x = 1,
		},
	}
end
do
	local function f(v)
		if v == nil then
			v = {
				a = {},
			}
		end
	end
	f({
		a = {
			x = 1,
		},
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local a = _param.a
		return a
	end
	f({
		a = {
			x = 1,
		},
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f({
		a = {
			x = 1,
		},
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	local w = {
		a = {
			x = 1,
		},
	}
	f(w)
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		return 1
	end
	f({
		a = {
			x = 1,
		},
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {}
		end
		local _binding = _param.a
		if _binding == nil then
			_binding = {}
		end
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f({})
	f({
		a = {},
	})
	f({
		a = {
			x = 1,
		},
	})
	f()
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		if _binding == nil then
			_binding = {}
		end
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f({})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = 1,
			}
		end
		local a = _param.a
		if a == nil then
			a = 1
		end
		return a
	end
	f({})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = 1,
				b = 2,
			}
		end
		local a = _param.a
		if a == nil then
			a = 1
		end
		local b = _param.b
		return a + b
	end
	f({
		b = 1,
	})
end
do
	local a = ({
		a = 1,
	}).a
	if a == nil then
		a = 1
	end
	print(a)
end
do
	local a
	a = ({
		a = 1,
	}).a
	if a == nil then
		a = 1
	end
	print(a)
end
do
	local function f(_param)
		local _binding = _param.a
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f({
		a = {
			x = 1,
		},
	})
	f({
		a = {},
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = 1,
				b = 2,
			}
		end
		local a = _param.a
		if a == nil then
			a = 1
		end
		local _rest = {}
		for _key, _value in _param do
			if _key ~= "a" then
				_rest[_key] = _value
			end
		end
		local r = _rest
		return r.b
	end
	f({
		b = 1,
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = 1,
				b = 2,
				c = { 1 },
			}
		end
		local a = _param.a
		if a == nil then
			a = 1
		end
		local _rest = {}
		for _key, _value in _param do
			if _key ~= "a" then
				_rest[_key] = _value
			end
		end
		local r = _rest
		return r.c
	end
	f({
		b = 1,
		c = {},
	})
end
do
	local C
	do
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(_param)
			if _param == nil then
				_param = {
					a = 2,
				}
			end
			local a = _param.a
			if a == nil then
				a = 1
			end
			print(a)
		end
	end
	C.new({})
	C.new()
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = { 1 },
			}
		end
		local a = _param.a
		if a == nil then
			a = {}
		end
		return a
	end
	f({
		a = { 1 },
	})
	f({})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = {
					b = 1,
				},
			}
		end
		local _binding = _param.a
		local b = _binding.b
		if b == nil then
			b = 1
		end
		return b
	end
	f({
		a = {},
	})
end
do
	local function f(_param)
		if _param == nil then
			_param = {
				a = 1,
			}
		end
		local x = _param.a
		if x == nil then
			x = 1
		end
		return x
	end
	f({})
end
do
	local k = "a"
	local function f(_param)
		if _param == nil then
			_param = {
				a = 1,
			}
		end
		local _key = k
		local x = _param[_key]
		if x == nil then
			x = 1
		end
		return x
	end
	f({})
end
do
	local a = ({
		a = 1,
	}).a
	if a == nil then
		a = 1
	end
	local b = ({
		b = "",
	}).b
	if b == nil then
		b = 1
	end
	print(a, b)
end
do
	local a
	local b
	local _binding = {
		a = "",
		b = 2,
	}
	local _binding_1 = _binding.a
	if _binding_1 == nil then
		_binding_1 = 1
	end
	a = _binding_1
	b = _binding.b
	print(a, b)
end
do
	local a
	local b
	local _binding = {
		b = 2,
	}
	local _binding_1 = _binding.a
	if _binding_1 == nil then
		_binding_1 = 1
	end
	a = _binding_1
	b = _binding.b
	print(a, b)
end
do
	for _, _binding in { {
		a = 1,
	}, {} } do
		local a = _binding.a
		if a == nil then
			a = 1
		end
		print(a)
	end
end
return nil
