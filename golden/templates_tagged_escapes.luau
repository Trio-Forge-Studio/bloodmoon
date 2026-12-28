-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What JavaScript cannot read of an escape stays in a tagged template as it is written. roblox-ts leaves it to Luau,
-- which reads it again.
local function tag(texts, ...)
	local values = { ... }
	for _, text in texts do
		print(text)
	end
	print(#values)
end
tag({ "ABC" })
tag({ "AéAé" })
tag({ "${1}`", "" }, 2)
tag({ [[it's "\u{67"]] })
tag({ [[a
\u{67 \x4]] })
tag({ "\\65\\066" })
tag({ "\\8" })
tag({ "\\65" })
tag({ "\\u{67 \\u12 \\x4g \\u{} \\u{110000}" })
tag({ "\\1", "\\256" }, 1)
-- In a type nothing is said of one, unless something is put in.
local raw = "\\u{67"
print(raw)
return nil
