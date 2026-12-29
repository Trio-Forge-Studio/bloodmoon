-- Runs the tests of the Luau of `bloodmoon test`: `bloodmoon-luau packages/testing/luau/tests/run.luau [FILE]`, where FILE holds a
-- text that the names of the tests must have. `apps/bloodmoon-luau/README.md` says how to build that program.
-- Every `*_tests.luau` beside this file gives a table of name -> function, which raises when it fails.
local only = string.match(host.read("job"), "^%s*(.-)%s*$") :: string
local here = string.match(host.read("script"), "^(.*)/") or "."

local files = {}
for _, name in host.list(here) do
	local module = string.match(name, "^(.*_tests)%.luau$")
	if module then
		table.insert(files, module)
	end
end
table.sort(files)

local passed, failed = 0, 0
for _, file in files do
	local loaded, tests = pcall(require, "./" .. file)
	if not loaded then
		failed += 1
		host.tell(`FAILED {file}: {tests}\n`)
		continue
	end
	local names = {}
	for name in tests do
		if string.find(`{file} {name}`, only, 1, true) then
			table.insert(names, name)
		end
	end
	table.sort(names)
	for _, name in names do
		local succeeded, problem = xpcall(tests[name], function(problem)
			return `{tostring(problem)}\n{debug.traceback(nil, 2)}`
		end)
		if succeeded then
			passed += 1
		else
			failed += 1
			host.tell(`FAILED {file}: {name}\n{problem}\n\n`)
		end
	end
end
host.tell(`{passed} passed, {failed} failed\n`)
if failed > 0 or passed == 0 then
	error("not all is well", 0)
end
