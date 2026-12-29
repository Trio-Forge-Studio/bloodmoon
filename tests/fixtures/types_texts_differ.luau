-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Where the methods of our texts differ from JavaScript's, as `docs/differences.md` says.
local function letters(text)
	print(string.upper(text))
end
local function blanks(text)
	print(`[{string.match(string.match(text, "^.*%S") or "", "^%s*(.*)")}]`)
end
local function below(count)
	local _success = pcall(function()
		print(`[{string.rep("a", count)}]`)
	end)
	if not _success then
		print("an error")
	end
end
return {
	letters = letters,
	blanks = blanks,
	below = below,
}
