-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The second file of the program, but it uses no package, so it is compiled after those that do.
local lost = "abandoned"
local function title(outcome)
	return if outcome == lost then "Left" else "Played"
end
return {
	title = title,
}
