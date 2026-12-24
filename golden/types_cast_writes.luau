-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Writes through a cast take what the cast says, whatever the place holds.
local count = 1
count = 2
count += 1
count += 3
local first = 1
first = 4
local _binding = {
	first = first + 5,
}
first = _binding.first
for _, _v in { 6, 7 } do
	count = _v
	print(count)
end
local box = {
	a = 1,
	b = "b",
}
box.a = 2
box.a += 2
box.a = 5
local kept = (box.a)
for _, key in keys do
	box[key] = key
end
local words
if words == nil then
	words = "words"
end
print(count, first, box.a, box.b, kept, words)
return nil
