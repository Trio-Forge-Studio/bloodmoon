-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is declared below the function that uses it is hidden by a variable of its name, which stays empty.
local later
local function below()
	return later(1)
end
local function above()
	return before(1)
end
print(above())
print((pcall(below)))
return nil
