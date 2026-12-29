-- Compiled with roblox-ts v3.0.0-dev-d850993
local multiline = (React.createElement("text", {
	label = "\x0aA\x0a  B\\n\"'",
}))
local single = React.createElement("text", {
	label = '\'"\\path',
})
local plain = React.createElement("text", {
	label = "A B",
})
local empty = React.createElement("text", {
	label = "",
})
local named = React.createElement("text", {
	["data-name"] = "é😀 &nope; & &lt;",
	label = 'it"s',
})
local child = React.createElement("text", nil, "\"'\\path\x001\x09\x0a\x0d\x7f\x1f")
local quotes = React.createElement("text", nil, "say \"it's\" [[now]] \\n")
local lines = (React.createElement("text", nil, "one \"two\" three\\"))
return {
	multiline = multiline,
	single = single,
	plain = plain,
	empty = empty,
	named = named,
	child = child,
	quotes = quotes,
	lines = lines,
}
