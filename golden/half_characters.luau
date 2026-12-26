-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Strings with one half of a character beyond U+FFFF, and text whose case changes its length.
local met = { true, true, true }
local apart = { true, true }
local others = { false, false, false, false }
local cut = { true, true }
local cases = { true, true, true, true, true, true, true }
local Kept = {
	Half = "�",
	Pair = "😀",
	Own = "􏠀",
}
local function parts(texts, ...)
	local held = { ... }
	return texts
end
local same = true
print("a�b", "😀", "a�b�", "􏠽")
print(Kept.Half, Kept.Pair, Kept.Own)
print(parts({ "�", "😀", "􏠀" }, 1, 2))
print(met, apart, others, cut, cases, same)
return nil
