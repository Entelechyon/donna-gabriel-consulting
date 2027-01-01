const NBSP = '\u00a0'
const JOINER = '\u2060' // invisible, and stops a break after a hyphen
const LONGEST = 26 // characters that still fit on one line of a small phone

// Keeps words together so lines break in sensible places on any screen:
// the first few words of a sentence stay with each other, so one word is never
// left alone at the end of the line before, and the last two words of the text
// stay together, so the final line is never a single word.
export function tidy(text: string) {
  const words = text.split(' ')
  if (words.length < 4) return text
  const glued = new Array<boolean>(words.length - 1).fill(false)

  // Length of the unbroken run that gap `at` would sit in, if it were glued.
  const run = (at: number) => {
    let from = at
    let to = at + 1
    while (from > 0 && glued[from - 1]) from--
    while (to < words.length - 1 && glued[to]) to++
    return words.slice(from, to + 1).join(' ').length
  }
  const glue = (at: number) => {
    if (run(at) > LONGEST) return false
    glued[at] = true
    return true
  }
  const ends = (word: string) => /[.?!:]["”’)]?$/.test(word)

  for (let start = 1; start < words.length - 1; start++) {
    if (!ends(words[start - 1])) continue
    // The first two words always, and a third when all three are short,
    // stopping at the sentence's end.
    for (let at = start; at < start + 2 && at < words.length - 1; at++) {
      const tooLong = at > start && words.slice(start, at + 2).join(' ').length > 18
      if (ends(words[at]) || tooLong || !glue(at)) break
      // A hyphen is a place a line can break too, as in "Last-minute".
      if (at === start) words[start] = words[start].replaceAll('-', '-' + JOINER)
    }
  }
  glue(words.length - 2)

  return words.reduce((line, word, index) => line + (glued[index - 1] ? NBSP : ' ') + word)
}
