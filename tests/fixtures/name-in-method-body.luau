-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Two types of one method are put in order by the type parameters that it names. TypeScript does not read the body of a method
-- with a written return type to find them, so the `T` that only `v = x` brings in does not count here, whatever the body says.
local ofEnum = function(x)
	return {
		m = function(self, u, v)
			if v == nil then
				v = x
			end
			local E
			do
				local _inverse = {}
				E = setmetatable({}, {
					__index = _inverse,
				})
				E.A = 0
				_inverse[0] = "A"
			end
			local y
			print(y)
			return u
		end,
	}
end
local ofName = function(x)
	return {
		m = function(self, u, v)
			if v == nil then
				v = x
			end
			local y
			print(y)
			return u
		end,
	}
end
local first = 0
local second = 0
print(if first ~= 0 and first == first and first then 1 else 2, if second ~= 0 and second == second and second then 3 else 4)
return nil
