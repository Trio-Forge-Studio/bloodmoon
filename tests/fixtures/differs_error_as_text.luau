-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a `catch` gets when the language itself stops: an object in JavaScript, a text in Luau.
local box = {}
local _success, _error = pcall(function()
	print(box.inner.n)
end)
if not _success then
	local e = _error
	print("a text:", type(e) == "string")
	print("a table:", type(e) == "table")
end
-- What the program throws itself comes as it is.
local _success_1, _error_1 = pcall(function()
	error({
		code = 1,
	})
end)
if not _success_1 then
	local e = _error_1
	print(e.code)
end
return nil
