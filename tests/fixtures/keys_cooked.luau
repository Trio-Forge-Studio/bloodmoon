-- Compiled with roblox-ts v3.0.0-dev-d850993
local B
do
	B = setmetatable({}, {
		__tostring = function()
			return "B"
		end,
	})
	B.__index = B
	function B.new(...)
		local self = setmetatable({}, B)
		return self:constructor(...) or self
	end
	function B:constructor(c)
	end
	function B:m()
		return "k"
	end
	function B:s()
		return "k"
	end
end
do
	local v = {
		["a/b"] = 1,
	}
	print(v["a/b"])
end
do
	local v = {
		q = 1,
	}
	print(v.q)
end
do
	local v = {
		["a\n"] = 1,
	}
	print(v["a\n"])
end
do
	local v = {
		["a\x41"] = 1,
	}
	print(v.aA)
end
do
	local v = {
		A = 1,
	}
	print(v.A)
end
do
	local v = {
		["\u{41}"] = 1,
	}
	print(v.A)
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
		function C:constructor()
			self["a/b"] = 1
		end
	end
	print(C.new()["a/b"])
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
		function C:constructor()
		end
		C["a/b"] = function(self)
			return 1
		end
	end
	local _self = C.new()
	print(_self["a/b"](_self))
end
do
	local _binding = {
		["a/b"] = 1,
	}
	local x = _binding["a/b"]
	print(x)
end
do
	local v = "a/b"
	print(v)
end
do
	local ab = 1
	print(ab)
end
do
	local v = {
		ab = 1,
	}
	print(v.ab)
end
do
	local v = {
		ab = 1,
	}
	print(v.ab)
end
do
	local v = {
		['a"b'] = 1,
	}
	print(v["a\"b"])
end
do
	local v = {
		["it's"] = 1,
	}
	print(v['it\'s'])
end
do
	local v = {
		[0x10] = 1,
		[1e3] = 2,
		[.5] = 3,
	}
	print(v[16], v[1000], v[0.5])
end
do
	local v = {
		["16"] = 1,
	}
	print(v[16])
end
do
	local v = {
		[16] = 1,
	}
	print(v["16"])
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
		function C:constructor()
			self[1] = 1
			self["2"] = 2
		end
	end
	print(C.new()[1], C.new()[2])
end
do
	local D
	do
		D = setmetatable({}, {
			__tostring = function()
				return "D"
			end,
		})
		D.__index = D
		function D.new(...)
			local self = setmetatable({}, D)
			return self:constructor(...) or self
		end
		function D:constructor()
		end
		do
			D._t = 1
			print(D._t + 1)
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
		end
		function C:m()
			local x = {
				[super.m(self)] = 1,
			}
			return "a"
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
		end
		function C:m()
			local x = {
				[super.m(self)] = function(self)
					return 1
				end,
			}
			return "a"
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
		end
		function C:m()
			local D
			do
				D = setmetatable({}, {
					__tostring = function()
						return "D"
					end,
				})
				D.__index = D
				function D.new(...)
					local self = setmetatable({}, D)
					return self:constructor(...) or self
				end
				function D:constructor()
				end
				D[super.m(self)] = function(self)
					return 1
				end
			end
			return "a"
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
		end
		function C:m()
			local x = {
				a = super.m(self),
			}
			return x.a
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
		end
		function C:m()
			local x = {
				[sc(super.m(self))] = 1,
			}
			print(x)
			return "a"
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
		end
		function C:m()
			local x = {
				[(function()
					return super.m(self)
				end)()] = 1,
			}
			print(x)
			return "a"
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor()
			super.constructor(self)
			local x = {
				[super.m(self)] = 1,
			}
			print(x)
		end
	end
end
do
	local C
	do
		local super = B
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
			__index = super,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor(...)
			super.constructor(self, ...)
			self.foo = {
				[super.m(self)] = 1,
			}
		end
	end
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
		function C:constructor()
		end
		function C:m()
			local x = {
				[sc("a")] = self,
			}
			print(x)
		end
	end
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
		function C:constructor()
		end
		function C:m()
			local x = {
				[self:n()] = 1,
			}
			print(x)
		end
		function C:n()
			return "a"
		end
	end
end
return nil
