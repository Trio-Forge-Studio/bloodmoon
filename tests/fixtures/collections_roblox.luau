-- Compiled with roblox-ts v3.0.0-dev-d850993
for key, item in pairs(list) do
	print(key, item)
end
for index, item in ipairs(list) do
	print(index, item)
end
for item in pairs(set) do
	print(item)
end
for key, count in pairs(map) do
	print(key, count)
end
for key, count in pairs(record) do
	print(key, count)
end
for _element, _element_1 in pairs(record) do
	local entry = { _element, _element_1 }
	print(entry)
end
for word, rest in string.gmatch("a b", "(%a)(.*)") do
	print(word, rest)
end
for _, child in game:GetService("Workspace"):GetChildren() do
	print(child.Name)
end
local _array = {}
local _length = #_array
local _iterFunc = pairs(map)
while true do
	local _results = { _iterFunc() }
	if _results[1] == nil then
		break
	end
	_length += 1
	_array[_length] = _results
end
local _array_1 = {}
local _length_1 = #_array_1
local _array_2 = game:GetDescendants()
table.move(_array_2, 1, #_array_2, _length_1 + 1, _array_1)
print(_array, #_array_1)
local part = Instance.new("Part")
part.Parent = game:GetService("Workspace")
if typeof(value) == "Instance" and value.ClassName == "Part" then
	print(value.Size + Vector3.new(1, 2, 3))
end
if type(value) == "table" then
	print(value)
end
if typeof(value) == "EnumItem" then
	print(value.Name)
end
local params = RaycastParams.new()
local _exp = game:GetService("Players"):GetPlayers()
local _arg0 = function(p)
	return p.Character
end
-- ▼ ReadonlyArray.mapFiltered ▼
local _newValue = {}
local _length_2 = 0
for _k, _v in _exp do
	local _result = _arg0(_v, _k - 1, _exp)
	if _result ~= nil then
		_length_2 += 1
		_newValue[_length_2] = _result
	end
end
-- ▲ ReadonlyArray.mapFiltered ▲
params.FilterDescendantsInstances = _newValue
local at = CFrame.new(0, 1, 0) * CFrame.new(part.Position) * Vector3.new()
print(at / 2, part.Position // 2, UDim2.new() + UDim2.new(1, 0, 1, 0))
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in map do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
print(_size, #"text", table.concat(string.split("a,b", ","), ", "), string.format("%d", 1), { next(map) })
local found, ending = string.find("text", "x")
print(found, ending, string.upper(string.sub("abc", 1, 2)), 5 // 2)
part.Touched:Connect(function(other)
	return print(other.Name)
end)
return nil
