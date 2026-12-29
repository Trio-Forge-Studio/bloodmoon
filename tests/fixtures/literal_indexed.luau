-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What Luau reads after a name only: a member or an index of something that is written as `nil`, `1`, `true` or a text.
local goes = function(f)
	return (pcall(f))
end
print("nil", goes(function()
	return (nil).a
end), goes(function()
	return nil
end))
print("index", goes(function()
	return (nil)[1]
end))
print("called", goes(function()
	return (nil)()
end))
print("method", goes(function()
	return (nil):m()
end))
local _result = nil
if _result ~= nil then
	_result = _result.a
end
print("optional", _result)
print("class", goes(function()
	return (nil).ClassName == "Folder"
end))
return nil
