-- What a request for a list gives: an object that shows a page at a time.

local kind = require("./kind")

-- ListKeysAsync looks at so many keys for a page.
local LOOKED_AT = 512

-- parts: instances
return function(parts: any)
	local instances = parts.instances

	instances.define("Pages", {
		methods = {
			GetCurrentPage = function(self: any): { any }
				kind.itself(self, "GetCurrentPage")
				return table.clone(instances.kept(self).shown)
			end,
			AdvanceToNextPageAsync = function(self: any)
				kind.itself(self, "AdvanceToNextPageAsync")
				instances.kept(self).advance()
			end,
		},
	})

	-- `all` is what there was at the first request; `again` asks for each further page, and `show` makes of an item what the
	-- program sees. `cursor` is what stands for an item as the place to go on after. An item with `is_left_out` is looked at
	-- and not shown, and a request looks at so many at most: a page may be empty and not the last.
	return function(
		class: string,
		all: { any },
		size: number,
		again: () -> (),
		show: (any) -> any,
		cursor: ((any) -> string)?
	): any
		local pages = instances.create(class)
		local kept = instances.kept(pages)
		local at = 0
		local function turn()
			kept.shown = {}
			local last = math.min(at + math.max(LOOKED_AT, size), #all)
			while at < last do
				local one = all[at + 1]
				local is_left_out = type(one) == "table" and one.is_left_out
				if not is_left_out then
					if #kept.shown == size then
						break
					end
					table.insert(kept.shown, show(one))
				end
				at += 1
			end
			local is_last = at >= #all
			instances.set_quiet(pages, "IsFinished", is_last)
			if cursor then
				instances.set_quiet(pages, "Cursor", if is_last then "" else cursor(all[at]))
			end
		end
		turn()
		function kept.advance()
			if at >= #all then
				error("No pages to advance to", 0)
			end
			again()
			turn()
		end
		return pages
	end
end
