-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A `<` whose right side is followed by a template: the first guess, type arguments, is wrong.
local function said(ok, text)
	return `{ok}: {text}`
end
local function sized(width)
	return {
		width = width,
		of = function(n)
			return width + n
		end,
	}
end
local LIMIT = 5
print(said(sized(1).width < LIMIT, `width {sized(2).width} under {LIMIT}px`))
print(said(LIMIT < LIMIT, `same {LIMIT}`))
print(said(LIMIT < LIMIT, `first {sized(3).of(4)} then {`inner {if sized(5).width < LIMIT then "a" else `b {LIMIT}`} end`}!`), said(true, "x"))
print(`outer {said(sized(1).width < LIMIT, `in {sized(6).width}`)} rest`)
local list = { LIMIT < LIMIT, `t {sized(7).width}`, LIMIT > 1 }
print(#list)
local of = function(a, b)
	if a == nil then
		a = LIMIT < 6
	end
	if b == nil then
		b = `d {sized(8).width}`
	end
	return `{a} {b}`
end
print(of())
return nil
