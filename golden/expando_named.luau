-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Properties that assignments give a function by a name a constant holds.
local key = "fixed"
local place = 3
local names = {
	deep = "inner",
}
local function plain(n)
	return n
end
plain[key] = 1
plain[key] = "one"
plain[place] = "three"
plain[mark] = true
plain[names.deep] = #{ 1, 2 }
local text = plain[place]
print(plain.fixed, text, plain[mark], plain.inner)
local arrow = function(a)
	return a
end
arrow[key] = arrow("x")
local held = arrow
print(held.fixed)
return {
	plain = plain,
	arrow = arrow,
}
