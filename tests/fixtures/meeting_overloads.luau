-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The order in which the signatures of a call are tried: those of one symbol come with the
-- declaration written last first, those of different symbols as they stand.
both:on("a", function(who, id)
	print(who.Name, #id)
end)
both:on("a", function(who)
	print(who.Name)
end)
both:on("b", function(who, text, count)
	print(who.Name, #text, count + 1)
end)
both:on("c", function(who, more)
	print(who.Name, more)
end)
turned:on("d", function(id)
	print(#id)
end)
turned:on("e", function(text, count)
	print(#text, count + 1)
end)
-- Both take the call, and what the first gives decides the Luau.
local counted = both:pick(1)
print(counted + 1)
local texted = turned:pick(1)
print(`{#texted}`)
-- Functions and signatures that have no name of their own.
print(functions(1) + 1)
print(members(1) + 1)
print(makers.new(1).left)
-- What an interface has itself comes before what it extends.
print(own(1) + 1)
-- One interface written twice: the second first.
print(twice(1) + 1, twice:pick(1) + 1)
-- A literal goes to the front, past what other symbols have.
print(special:get("one") + 1, #special:get("two"))
return nil
