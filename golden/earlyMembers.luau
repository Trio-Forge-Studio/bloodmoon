-- Compiled with roblox-ts v3.0.0-dev-d850993
local pressed = make().hovered()
local chosen = pick() == "x"
return {
	pressed = pressed,
	chosen = chosen,
}
