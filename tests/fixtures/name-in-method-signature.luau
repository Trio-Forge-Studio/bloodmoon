-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Two types of one method are put in order by the type parameters that its signature names. A type that is declared inside a generic
-- brings none of them with it, and `typeof x` only those that `x` is declared under. So the `T` that only `v = x` brings in does not
-- count here, but where the signature asks for `typeof x` itself.
local flag = 1
local make = function(k)
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.A = 0
		_inverse[0] = "A"
	end
	print(k)
	return {
		ofInterface = function(x)
			return {
				m = function(self, u, v, w)
					if v == nil then
						v = x
					end
					return u
				end,
			}
		end,
		ofMember = function(x)
			return {
				m = function(self, u, v, w)
					if v == nil then
						v = x
					end
					return u
				end,
			}
		end,
		ofOutside = function(x)
			return {
				m = function(self, u, v, w)
					if v == nil then
						v = x
					end
					return u
				end,
			}
		end,
		ofAround = function(x)
			return {
				m = function(self, u, v, w)
					if v == nil then
						v = x
					end
					return u
				end,
			}
		end,
		ofOwn = function(x)
			return {
				m = function(self, u, v, w)
					if v == nil then
						v = x
					end
					return u
				end,
			}
		end,
	}
end
local made = make(0)
local ofInterface = 0
local ofMember = 0
local ofOutside = 0
local ofAround = 0
local ofOwn = ""
print(if ofInterface ~= 0 and ofInterface == ofInterface and ofInterface then 1 else 2, if ofMember ~= 0 and ofMember == ofMember and ofMember then 3 else 4, if ofOutside ~= 0 and ofOutside == ofOutside and ofOutside then 5 else 6, if ofAround ~= 0 and ofAround == ofAround and ofAround then 7 else 8, if ofOwn ~= "" and ofOwn then 9 else 10)
return nil
