// A value in a text that begins with a table: Luau doesn't read two braces in a row, so it is in parentheses. roblox-ts leaves them out.
print(`made: ${new Set<number>() !== undefined}`);
print(`given: ${[1, 2].size() === 2}`);
print(`both: ${[1].size() + 1}${[1, 2].size() > 1 && "yes"} ${[3][0]} ${{ a: 1 }.a}`);
export {};
