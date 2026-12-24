-- Runs the tests of the Luau of `bloodmoon test`: `lune run testing/luau/tests/run.luau [TEXT]`.
-- Every `*_tests.luau` beside this file gives a table of name -> function, which raises when it fails.
local fs = require("@lune/fs")
local process = require("@lune/process")

local only = process.args[1]
local here = string.match(string.gsub(debug.info(1, "s"), '^%[string "(.*)"%]$', "%1"), "^(.*)[/\\]") or "."

local files = {}
for _, name in fs.readDir(here) do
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
		print(`FAILED {file}: {tests}`)
		continue
	end
	local names = {}
	for name in tests do
		if not only or string.find(`{file} {name}`, only, 1, true) then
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
			print(`FAILED {file}: {name}\n{problem}\n`)
		end
	end
end
print(`{passed} passed, {failed} failed`)
process.exit(if failed > 0 or passed == 0 then 1 else 0)
