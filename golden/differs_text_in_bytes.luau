-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The length and the places of text: bytes in Luau, UTF-16 units in JavaScript.
local plain = "cafe"
local accent = "café"
local face = "😀!"
print(#plain, string.sub(plain, 4, 4))
print(#accent)
print(#face)
print(string.sub(accent, 1, 3), string.sub(accent, 5) == "")
print(accent .. face, accent == "caf" .. "é")
return nil
