-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The value of a function that is read above its line, and not called there. It is nothing with roblox-ts, and nothing says so.
local below
local kept = below
local list = { below }
local box = {
	f = below,
}
function below()
	return 1
end
print("a variable:", kept ~= nil)
print("a list:", #list)
print("an object:", box.f ~= nil)
local reached
print("a condition:", if reached ~= nil then "there" else "not there")
print(reached)
function reached()
	return 1
end
-- Below its line, and in a function that runs below it, it is there.
local last
local later = function()
	return last
end
function last()
	return 1
end
print("read later:", later() == last)
return nil
