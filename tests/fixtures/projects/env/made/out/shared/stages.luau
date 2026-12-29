-- Compiled with roblox-ts v3.0.0-dev-d850993
local stage = "production"
print("production", `in {"production"}`, #"production", { "production" }, "production", "production", "production")
print(true, true, false, true, "production" == `production`)
print("production" == stage, if false then 1 else 2, not false, "production" == "production")
print("from the session", #"from the session", 8080, typeof(true))
repeat
	if "production" == "production" then
		print("yes")
		break
	end
	if "production" == "test" then
		-- Stays.
		print("no")
	end
until true
while false do
end
local default = "production"
return {
	default = default,
}
