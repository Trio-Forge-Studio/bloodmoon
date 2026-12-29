-- Runs the tests of the plugin: `lune run packages/rojo/studio/tests/run [TEXT]`, where the names of the tests must have TEXT.
-- Every `*_tests.luau` beside this file gives a table of name -> function, which raises when it fails.
local fs = require("@lune/fs")
local process = require("@lune/process")

local only = process.args[1] or ""
local here = string.match(debug.info(1, "s"), "^%[?s?t?r?i?n?g? ?\"?(.*)[/\\]") or "."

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
	local tests = (require :: any)("./" .. file)
	local names = {}
	for name in tests do
		if string.find(`{file} {name}`, only, 1, true) then
			table.insert(names, name)
		end
	end
	table.sort(names)
	for _, name in names do
		local is_done, why = xpcall(tests[name], function(why)
			return `{tostring(why)}\n{debug.traceback(nil, 2)}`
		end)
		if is_done then
			passed += 1
		else
			failed += 1
			print(`FAILED {file}: {name}\n{why}\n`)
		end
	end
end
print(`{passed} passed, {failed} failed`)
process.exit(if failed > 0 or passed == 0 then 1 else 0)
