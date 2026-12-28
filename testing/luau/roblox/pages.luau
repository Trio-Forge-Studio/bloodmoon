-- What a request for a list gives: an object that shows a page at a time.

local kind = require("./kind")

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
	-- program sees. `cursor` is what stands for an item as the place to go on after.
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
		local from = 0
		local function turn()
			kept.shown = {}
			for at = from + 1, math.min(from + size, #all) do
				table.insert(kept.shown, show(all[at]))
			end
			local is_last = from + size >= #all
			instances.set_quiet(pages, "IsFinished", is_last)
			if cursor then
				instances.set_quiet(pages, "Cursor", if is_last then "" else cursor(all[from + size]))
			end
		end
		turn()
		function kept.advance()
			if from + size >= #all then
				error("No pages to advance to", 0)
			end
			again()
			from += size
			turn()
		end
		return pages
	end
end
