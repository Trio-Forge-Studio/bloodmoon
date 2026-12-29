-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A value in a text that begins with a table: Luau doesn't read two braces in a row, so it is in parentheses. roblox-ts leaves them out.
print(`made: {({} ~= nil)}`)
print(`given: {#{ 1, 2 } == 2}`)
print(`both: {#{ 1 } + 1}{#{ 1, 2 } > 1 and "yes"} {({ 3 })[1]} {({
	a = 1,
}).a}`)
return nil
