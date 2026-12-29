-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Texts that roblox-ts makes Luau of that does not load: a carriage return, a zero and a `\` at the end of one, and what
-- only looks like an escape.
local function tag(texts, ...)
	local values = { ... }
	for _, text in texts do
		print(#text, text)
	end
	print(#values)
end
tag({ "a\rb" })
tag({ '\r\n"both" \'quotes\'\\' })
tag({ '"\r"' })
tag({ "a\000b" })
tag({ "a\0001" })
tag({ "ends in \\" })
tag({ "\\u{67 \\x4g \\256" })
local Text = {
	Return = "a\r\nb",
	Zero = "\000",
	Slash = "\\",
	Hex = "\\x4g",
}
print(#Text.Return, Text.Return, #Text.Zero, Text.Slash, Text.Hex)
return nil
