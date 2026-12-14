import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adjacent, extendTrail, matchingTrail, trailPuzzles } from './wordTrailsData.ts'
import { winterTrailPuzzles } from '../winter/wordTrailsData.ts'

test('seasonal puzzles cover every cell exactly once with connected words and an edge-to-edge word', () => {
  assert.equal(winterTrailPuzzles.length, 2)
  for (const puzzle of [...trailPuzzles, ...winterTrailPuzzles]) {
    const width = puzzle.rows[0].length
    assert.equal(width, 6)
    assert.equal(puzzle.rows.length, 6)
    assert.ok(puzzle.rows.every((row) => row.length === width && /^[A-Z]+$/.test(row)))
    assert.ok(puzzle.words.length >= 7)
    assert.equal(puzzle.words.filter((word) => word.special).length, 1)
    const used = new Set()
    for (const word of puzzle.words) {
      assert.equal(word.cells.map((cell) => puzzle.rows[Math.floor(cell / width)]?.[cell % width]).join(''), word.word)
      assert.equal(new Set(word.cells).size, word.cells.length)
      word.cells.forEach((cell, index) => {
        assert.ok(cell >= 0 && cell < width * puzzle.rows.length)
        assert.ok(!used.has(cell), `${puzzle.id}: repeated cell ${cell}`)
        used.add(cell)
        if (index) assert.ok(adjacent(word.cells[index - 1], cell, width))
      })
      assert.equal(matchingTrail(puzzle, word.cells), word)
      assert.equal(matchingTrail(puzzle, [...word.cells].reverse()), word)
      if (word.special) {
        const rows = word.cells.map((cell) => Math.floor(cell / width))
        const cols = word.cells.map((cell) => cell % width)
        assert.ok((rows.includes(0) && rows.includes(puzzle.rows.length - 1)) || (cols.includes(0) && cols.includes(width - 1)))
      }
    }
    assert.equal(used.size, width * puzzle.rows.length)
  }
})

test('paths allow adjacent letters, undo, and reject repeats and jumps', () => {
  assert.deepEqual(extendTrail([], 0, 6), [0])
  assert.deepEqual(extendTrail([0], 7, 6), [0, 7])
  assert.deepEqual(extendTrail([0, 7], 0, 6), [0])
  assert.deepEqual(extendTrail([0, 7, 8], 0, 6), [0, 7, 8])
  assert.deepEqual(extendTrail([0], 5, 6), [0])
})

test('winter theme words take different, winding routes across opposite edges', () => {
  const [first, second] = winterTrailPuzzles.map((puzzle) => puzzle.words.find((word) => word.special).cells)
  assert.notDeepEqual(first, second)
  assert.ok(first.some((cell) => cell % 6 === 0) && first.some((cell) => cell % 6 === 5))
  assert.ok(second.some((cell) => cell < 6) && second.some((cell) => cell >= 30))
  for (const path of [first, second]) {
    const steps = path.slice(1).map((cell, index) => [Math.floor(cell / 6) - Math.floor(path[index] / 6), cell % 6 - path[index] % 6].join(','))
    assert.ok(new Set(steps).size > 1)
  }
})

test('only the special word crosses opposite edges in each winter puzzle', () => {
  for (const puzzle of winterTrailPuzzles) {
    const width = puzzle.rows[0].length
    const crosses = puzzle.words.filter(({ cells }) => {
      const rows = cells.map((cell) => Math.floor(cell / width))
      const cols = cells.map((cell) => cell % width)
      return (rows.includes(0) && rows.includes(puzzle.rows.length - 1)) ||
        (cols.includes(0) && cols.includes(width - 1))
    })
    assert.equal(crosses.length, 1, puzzle.name)
    assert.equal(crosses[0].special, true)
    const endpoints = [crosses[0].cells[0], crosses[0].cells.at(-1)]
    assert.ok(
      (endpoints.some((cell) => cell % width === 0) && endpoints.some((cell) => cell % width === width - 1)) ||
      (endpoints.some((cell) => cell < width) && endpoints.some((cell) => cell >= width * (puzzle.rows.length - 1))),
    )
  }
})

test('winter word paths never intersect, including between diagonal cells', () => {
  for (const puzzle of winterTrailPuzzles) {
    const width = puzzle.rows[0].length
    const point = (cell) => [cell % width, Math.floor(cell / width)]
    const orient = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const onSegment = (a, b, p) => orient(a, b, p) === 0 &&
      p[0] >= Math.min(a[0], b[0]) && p[0] <= Math.max(a[0], b[0]) &&
      p[1] >= Math.min(a[1], b[1]) && p[1] <= Math.max(a[1], b[1])
    const intersects = (a, b, c, d) => {
      const abC = orient(a, b, c)
      const abD = orient(a, b, d)
      const cdA = orient(c, d, a)
      const cdB = orient(c, d, b)
      return (abC * abD < 0 && cdA * cdB < 0) ||
        onSegment(a, b, c) || onSegment(a, b, d) || onSegment(c, d, a) || onSegment(c, d, b)
    }
    const segments = puzzle.words.flatMap(({ word, cells }) =>
      cells.slice(1).map((cell, index) => ({ word, index, a: point(cells[index]), b: point(cell) })))
    for (let i = 0; i < segments.length; i += 1) {
      for (let j = i + 1; j < segments.length; j += 1) {
        const first = segments[i]
        const second = segments[j]
        if (first.word === second.word && Math.abs(first.index - second.index) === 1) continue
        assert.equal(intersects(first.a, first.b, second.a, second.b), false,
          `${puzzle.name}: ${first.word} intersects ${second.word}`)
      }
    }
  }
})

test('each winter word has only one possible path through its letters', () => {
  for (const puzzle of winterTrailPuzzles) {
    const width = puzzle.rows[0].length
    const letters = puzzle.rows.join('')
    for (const { word } of puzzle.words) {
      function countPaths(path) {
        if (path.length === word.length) return 1
        let count = 0
        for (let cell = 0; cell < letters.length; cell += 1) {
          if (!path.includes(cell) && adjacent(path.at(-1), cell, width) && letters[cell] === word[path.length]) {
            count += countPaths([...path, cell])
          }
        }
        return count
      }
      let matches = 0
      for (let cell = 0; cell < letters.length; cell += 1) {
        if (letters[cell] === word[0]) matches += countPaths([cell])
      }
      assert.equal(matches, 1, `${puzzle.name}: ${word}`)
    }
  }
})
