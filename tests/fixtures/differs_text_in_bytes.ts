// The length and the places of text: bytes in Luau, UTF-16 units in JavaScript.
const plain = "cafe";
const accent = "café";
const face = "😀!";
print(plain.size(), plain.sub(4, 4));
print(accent.size());
print(face.size());
print(accent.sub(1, 3), accent.sub(5) === "");
print(accent + face, accent === "caf" + "é");
export {};
