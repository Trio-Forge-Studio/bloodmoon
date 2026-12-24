-- Compiled with roblox-ts v3.0.0-dev-d850993
--/ <reference types="shop" />
--/ <reference types="street" />
local both = function(price)
	return price + price
end
local parts = function(part)
	return part + part
end
local far = function(street)
	return street.length + street.length
end
return {
	both = both,
	parts = parts,
	far = far,
}
