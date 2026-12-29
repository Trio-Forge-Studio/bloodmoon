-- The source of `bloodmoon/testing`. `bloodmoon test` gives a spec its own functions in the place of these, which are in
-- `packages/testing/luau/players.luau`. Anywhere else there is no world for them. After a change, run
-- `node packages/library/write.mjs`.

local function addPlayer()
	error("addPlayer only works in a test that `bloodmoon test` runs", 2)
end

local function removePlayer()
	error("removePlayer only works in a test that `bloodmoon test` runs", 2)
end

local function asPlayer()
	error("asPlayer only works in a test that `bloodmoon test` runs", 2)
end
