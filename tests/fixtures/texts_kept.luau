-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Texts that roblox-ts puts into Luau as they are, where a line break right after `[[` is lost and a `\` begins
-- an escape.
local function tag(texts, ...)
	local values = { ... }
	for _, text in texts do
		print(#text, text)
	end
	print(#values)
end
tag({ [[

first]] })
tag({ [[

]] })
tag({ [[


two of them]] })
tag({ "", [[

after a value]], [[

]] }, 1, 2)
tag({ [[

"both" 'quotes']] })
tag({ [==[]]
and ]=]]==] })
tag({ [=[

]]]=] })
-- Not at the start, and none.
tag({ [[last
]] })
tag({ [["both" 'quotes']] })
-- A `\`.
tag({ "\\n\\65\\" })
tag({ '"\\n"' })
tag({ [['\"']] })
tag({ [[\
\n]] })
local Text = {
	Break = [[

break]],
	Slash = "a\\nb",
	Quoted = '"\\"',
	Path = "C:\\new\\table",
	Plain = "plain",
}
print(#Text.Break, Text.Break, Text.Slash, Text.Quoted, Text.Path, Text.Plain)
local Mixed
do
	local _inverse = {}
	Mixed = setmetatable({}, {
		__index = _inverse,
	})
	Mixed.Zero = 0
	_inverse[0] = "Zero"
	Mixed.Break = [[

break]]
	Mixed.Slash = "\\065"
end
print(Mixed.Zero, Mixed.Break, Mixed.Slash)
print([[

break]], "\\t")
-- As a key too.
local keyed = {
	[ [[

break]] ] = 1,
	["\\t"] = 2,
}
print(keyed["\nbreak"], keyed["\\t"], keyed[ [[

break]] ], keyed["\\t"])
return nil
