-- Compiled with roblox-ts v3.0.0-dev-d850993
between(id(), "macro_args@Thing", id())
between({ id("macro_args@Other") }, "macro_args@Thing", { id() })
between({
	a = id(),
	b = function()
		return id()
	end,
}, "given", { id() })
between((id("macro_args@Other")), "macro_args@Thing")
between(#id("macro_args@Other"), "macro_args@Thing")
nothing({ id() })
later(function()
	print(id("macro_args@Other"))
	later(function()
		return print(id("macro_args@Thing"))
	end, "macro_args@Other")
end, "macro_args@Thing")
return nil
