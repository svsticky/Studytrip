// The word that opens the easter egg, typed anywhere on a page. Used in the
// browser (copied to /static/js/) and in the tests.
export const SECRET = [..."sticky"];

// How many keys of the sequence have been typed in a row after this key. Equal
// to sequence.length means it is complete. A wrong key doesn't always reset to
// 0: after "sts" you are still one key in, as the last "s" counts.
export function advance(progress, key, sequence = SECRET) {
  const typed = [...sequence.slice(0, progress), key.toLowerCase()];
  for (let start = 0; start < typed.length; start++) {
    const tail = typed.slice(start);
    if (tail.every((k, i) => k === sequence[i])) return tail.length;
  }
  return 0;
}
