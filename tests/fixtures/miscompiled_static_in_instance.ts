// `in` finds what belongs to the class in an instance of it.
class Team {
	static score = 5;
	static found() {}
	size = 1;
	name() {}
}
const team = new Team();
print("a static field:", "score" in team);
print("a static method:", "found" in team);
print("a field:", "size" in team);
print("a method:", "name" in team);
export {};
