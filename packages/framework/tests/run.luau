-- Runs the tests of the Luau of this package, in a world that stands for Roblox. With Lune, as the checks do, from the folder of the
-- repository: `LUNE_LUAU_JIT=false lune run packages/framework/tests/run.luau [TEXT]`, where TEXT is what the names of the tests must have.
-- With our own machine: `bloodmoon-luau packages/framework/tests/run.luau [FILE]`, where FILE holds that text.
-- Every `*_tests.luau` beside this file gives a table of name -> function, which raises when it fails.
local host: any = host or require("./lune_host")
local only = string.match(host.read("job") or "", "^%s*(.-)%s*$") :: string
local here = string.match(host.read("script") :: string, "^(.*)/") or "."

local passed, failed = 0, 0
for _, name in host.list(here) :: { string } do
	local file = string.match(name, "^(.*_tests)%.luau$")
	if not file then
		continue
	end
	local tests = require("./" .. file)
	local names = {}
	for test in tests do
		if string.find(`{file} {test}`, only, 1, true) then
			table.insert(names, test)
		end
	end
	table.sort(names)
	for _, test in names do
		local ok, problem = xpcall(tests[test], function(problem)
			return `{tostring(problem)}\n{debug.traceback(nil, 2)}`
		end)
		if ok then
			passed += 1
		else
			failed += 1
			host.tell(`FAILED {file}: {test}\n{problem}\n\n`)
		end
	end
end
host.tell(`{passed} passed, {failed} failed\n`)
if failed > 0 or passed == 0 then
	error("not all is well", 0)
end
