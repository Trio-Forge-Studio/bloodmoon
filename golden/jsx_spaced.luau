-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What stands between the parts of a tag. A text is one of JSX, without escapes, but not behind a comment. That it is one
-- behind a space too, where roblox-ts still follows escapes, is told in `syntax/jsx.blood`.
local function near()
	return React.createElement("text", {
		a = "C:\\users\\x41\\new",
		b = '\\u{1F600}\\',
		c = "<\\n\x0a",
		d = "two\x0a\x09lines",
	})
end
local function spaced()
	return React.createElement("text", {
		a = "users",
		b = '"',
		c = "<\x0a\x0a",
		d = "tab",
	})
end
local function closing()
	return React.createElement("text", {
		a = "\n",
	}, React.createElement("text", nil, 1), React.createElement("a:b"), React.createElement("text"))
end
return {
	near = near,
	spaced = spaced,
	closing = closing,
}
