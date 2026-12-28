-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A statement that begins with `(` behind a `do` loop: Luau can't tell it from a call of what the loop asks, and doesn't load the file.
local box = {
	n = 0,
}
local given = function()
	return box
end
local turns = 0
repeat
	do
		turns += 1
	end
until not (turns < 3)
(given()).n = turns
print(box.n)
return nil
