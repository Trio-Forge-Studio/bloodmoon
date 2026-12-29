-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A `(` in the next line would read as a call of what a statement ends with, which Luau refuses.
local made = {
	z = 0,
}
local list = { 5, 6, 7 }
local function held()
	return made
end
local turns = 0
repeat
	do
		turns += 1
	end
until not (turns < 2);
(held()).z = 1
local isOver = false
repeat
	do
		isOver = true
	end
until isOver;
-- A comment between them
(held()).z += 1
repeat
	do
	end
until not (turns > 5);
(held()).z += 1
-- The parentheses that Luau needs and TypeScript does not
local isFull = not (#list == 0);
(held()).z += 1
local at = 2 * ((table.find(list, 6) or 0) - 1);
(held()).z += 1
at = -((table.find(list, 7) or 0) - 1);
(held()).z += 1
local either = if isFull then 1 else 10 - ((table.find(list, 6) or 0) - 1);
(held()).z += 1
print(turns, isOver, isFull, at, either, made.z)
-- Nothing to keep apart
at -= (table.find(list, 6) or 0) - 1
(held()).z += 1
repeat
	do
	end
until not false
(held()).z += 1
local last = #list;
(held()).z += 1
print(at, last, made.z)
return nil
