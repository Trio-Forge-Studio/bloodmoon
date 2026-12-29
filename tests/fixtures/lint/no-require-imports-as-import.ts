// rules: @typescript-eslint/no-require-imports [{ "allowAsImport": true }]
import one = require("./one");
export import two = require("./two");
const a = require(script.Parent as ModuleScript);
print(one, a);
