-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Calls of a `Function`, which takes anything.
local held = {
	run = function(a)
		return print("ran", a)
	end,
}
held.run(1, "more")
local run = function()
	return print("again")
end
run()
return nil
