### New

- **`bloodmoon test`: `utf8.graphemes` works.** A spec can cut a string into the characters a person sees, such as a letter with its accent, a flag or a family
  of emoji, with the rules of Unicode 15.1.0. A string that is not UTF-8, and a place that falls inside a character or cuts a cluster in two, raise an error that says so.
