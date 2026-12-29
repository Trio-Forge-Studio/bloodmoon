-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function pair()
	log()
	return 7, 8
end
local value = ({ pair() })[key() + 1]
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function pair()
	return 7, 8
end
local function keep(value)
	return value
end
local function read()
	return keep({ pair() })
end
local stored = (read())[2]
local forwarded = (select(2, invoke(pair)))
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function pair()
	return 7, 8
end
local i = 0
local first = (pair())
local second = (select(2, pair()))
local _original = i
i += 1
local dynamic = ({ pair() })[_original + 1]
local _original_1 = i
i += 1
local bare = ({ pair() })[_original_1 + 1]
return nil
