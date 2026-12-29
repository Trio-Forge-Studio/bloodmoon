-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A test against every class of Roblox. In the `if`, a value is one of hundreds of classes, and one of them, `Instance`, covers all others.
local function highest(instance, className)
	local current = instance
	local found
	while current do
		if current:IsA(className) then
			found = current
		end
		current = current.Parent
	end
	return found
end
local function named(instance, className)
	if instance:IsA(className) then
		print(instance.Name)
	end
	return instance.Name
end
local function run()
	local outer = Instance.new("Folder")
	outer.Name = "outer"
	local model = Instance.new("Model")
	model.Name = "model"
	model.Parent = outer
	local inner = Instance.new("Folder")
	inner.Name = "inner"
	inner.Parent = model
	local _result = highest(inner, "Folder")
	if _result ~= nil then
		_result = _result.Name
	end
	local _result_1 = highest(inner, "Model")
	if _result_1 ~= nil then
		_result_1 = _result_1.Name
	end
	local _result_2 = highest(inner, "Sound")
	if _result_2 ~= nil then
		_result_2 = _result_2.Name
	end
	print(_result, _result_1, _result_2)
	print(named(inner, "Folder"), named(inner, "Model"))
end
return {
	highest = highest,
	named = named,
	run = run,
}
