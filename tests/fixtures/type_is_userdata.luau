-- Compiled with roblox-ts v3.0.0-dev-d850993
-- For the names that Luau itself has, `typeIs` asks `type`: a value of Roblox is "userdata", and what `typeOf` calls it.
local folder = Instance.new("Folder")
print("Instance:", type(folder) == "userdata", typeof(folder) == "Instance", type(folder) == "table", typeof(folder))
print("Vector3:", type(Vector3.one) == "vector", typeof(Vector3.one) == "Vector3", type(Vector3.one) == "userdata")
print("Color3:", type(Color3.new()) == "userdata", typeof(Color3.new()) == "Color3")
print("others:", type(1) == "userdata", type({}) == "userdata", type(nil) == "userdata", type("") == "vector")
return nil
