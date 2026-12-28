-- Compiled with roblox-ts v3.0.0-dev-d850993
mock:mockImplementation(function()
	error("rate-limited", 0)
end)
local object = {
	method = (function()
		return 42
	end),
}
object:method(100)
local callback = (function()
	return 43
end)
callback(nil, 100)
return nil
