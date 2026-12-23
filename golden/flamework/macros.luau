-- Compiled with roblox-ts v3.0.0
-- What a macro can ask for besides guards.
--* @metadata macro 
--* @metadata macro 
--* @metadata macro 
--* @metadata macro 
--* @metadata macro 
--* @metadata macro 
id("macros@Thing")
id("$p:string")
id("$ps:lit")
id("$pn:12")
id("macros@$p:error")
id("@rbxts/compiler-types:types/Array@Array")
id("macros@$p:error")
id("$p:boolean")
text("Thing")
text("string | undefined")
text("{ a: number; b?: string | undefined; }")
print(line(42))
where("here", 1, 13, 'where(\"here\")')
where("there", 2, 25, 'where(\"there\", undefined)')
many({
	id = "macros@Thing",
	both = { "Thing", 45 },
	fixed = "yes",
	three = 3,
	no = false,
})
local thing = {
	size = 1,
}
given(thing, "macros@Thing")
given(thing, "explicit")
given(id(), "$p:string")
return nil
