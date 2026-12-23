-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local made = TS.Promise.new(function(resolve, reject, onCancel)
	onCancel(function()
		return print("cancelled")
	end)
	if math.random() > 0.5 then
		resolve(1)
	end
	reject("no")
end)
local empty = TS.Promise.new(function(resolve)
	return resolve()
end)
local chained = TS.async(function()
	return TS.Promise.new(function(resolve)
		return resolve(pn)
	end)
end)
pn:andThen(function(x)
	return print(x + 1)
end)
pn:andThen(function(x)
	return print(x + 1)
end):catch(function(e)
	return print(e)
end)
pn:tap(print):finally(function()
	return print("done")
end)
local _result = maybe
if _result ~= nil then
	_result:andThen(function(x)
		return print(x)
	end)
end
local _result_1 = maybe
if _result_1 ~= nil then
	_result_1:cancel()
end
print(pn:expect() + 1, pn:getStatus() == "Started", TS.Promise.Status.Resolved)
TS.Promise.delay(1):andThenReturn("a"):timeout(2, "late")
-- Not a function of Roblox's own, so `find()` needs no parentheses.
print(TS.Promise.reject(find(1)), TS.Promise.race({ pn, pn }), TS.Promise.try(function()
	return 1
end))
local list = { pn, made }
print(TS.Promise.some(list, 1), empty, chained, TS.Promise)
return nil
