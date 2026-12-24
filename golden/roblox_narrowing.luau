-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Members of types that are alternatives by the hundred.
local function sized(x)
	return if typeof(x) == "Instance" and x:IsA("BasePart") then x.Size.X else 1
end
local function renamed(x)
	return x:GetPropertyChangedSignal("Name")
end
return {
	sized = sized,
	renamed = renamed,
}
