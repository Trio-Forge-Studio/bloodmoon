-- The errors for what Roblox has and we do not. One place, so that they all say what to do.

local missing = {}

-- `name` as the program writes it: "TextService:GetTextSize", "CFrame.fromRotationBetweenVectors".
function missing.text(name: string, why: string?): string
	local reason = if why then ` ({why})` else ""
	return `{name} does not exist in bloodmoon test{reason}. Mock it, or run this spec in Roblox.`
end

-- Level 0 gives no place, for where the one who calls is not the program.
function missing.raise(name: string, why: string?, level: number?): never
	error(missing.text(name, why), if level == 0 then 0 else (level or 1) + 1)
end

-- Stands where a whole global is absent. It raises when something is read from it, so naming it is harmless.
function missing.global(name: string, why: string?): any
	local function raise(_, key: any): never
		missing.raise(if key == nil then name else `{name}.{tostring(key)}`, why, 2)
	end
	return table.freeze(setmetatable({}, {
		__index = raise,
		__newindex = raise,
		__call = function(_: any): never
			missing.raise(name, why, 2)
		end,
	}))
end

return missing
