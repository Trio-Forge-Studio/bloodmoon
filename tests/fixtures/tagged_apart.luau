-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A tag that is read from an object and then called apart from it, and templates that follow each other.
local texts = {
	size = function(parts, ...)
		local values = { ... }
		return #parts + #values
	end,
	first = function(parts)
		return parts[1]
	end,
}
local _ = 0
print((texts.first)({ "alone" }))
local count = 0
local _1 = 0
local _exp = (texts.size)
local _original = count
count += 1
local _original_1 = count
count += 1
print(_exp({ "a", "b", "" }, _original, _original_1), count)
local _2 = 0
local _exp_1 = (texts.size)
local _original_2 = count
count += 1
_exp_1({ "dropped", "" }, _original_2)
print(count)
local chain = function(parts)
	return function(more)
		return `{parts[1]}{more[1]}`
	end
end
print(chain({ "one" })({ "two" }))
local maybe = nil
print(if maybe ~= nil then maybe({ "three" }) else "none")
print(table.concat({ texts.first({ "x" }), `y` }, ", "))
return nil
