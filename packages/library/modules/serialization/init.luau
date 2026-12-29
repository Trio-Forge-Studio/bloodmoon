-- The source of `bloodmoon/serialization`. It only declares functions, as every module of the library. After a change, run
-- `node packages/library/write.mjs`.
--
-- The compiler writes a serializer as a table: `{ code = …, header = …, size = 6, write = writeShoot, read = readShoot }`.
-- `header` is the number that `toBuffer` of `bloodmoon` puts in front, and `size` is a number or a function, as it takes it.
-- The calls are the compiler's too: `shoot.write(out, at, value, 2)`.

local function size(self: any, value: any): number
	return if type(self.size) == "number" then self.size else self.size(value, 3, 1)
end
