-- Run by `../compiles.mjs` with `bloodmoon-luau`, whose Luau is newer than Lune's: a line for each file, empty when it is read.
-- The job has each file behind a line with its number of bytes.
local text = host.read("job") :: string
local at = 1
while at <= #text do
	local stop = string.find(text, "\n", at, true) :: number
	local size = tonumber(string.sub(text, at, stop - 1)) :: number
	local work, why = host.load(host.compile(string.sub(text, stop + 1, stop + size)), "=file", {})
	host.tell(if work then "\n" else (string.match(tostring(why), "[^\n]*") :: string) .. "\n")
	at = stop + size + 1
end
