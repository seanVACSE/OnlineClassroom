import type { TrailPuzzle } from '../thanksgiving/wordTrailsData'

// Each path fills its cells in order; together the paths use every letter.
const paths = [
  [0, 1, 7, 8, 2, 3, 4, 5], [25, 24, 30, 31], [26, 32, 33, 27, 28],
  [23, 29, 35, 34], [15, 9, 10, 11, 17], [21, 22, 16], [20, 14, 13, 19], [6, 12, 18],
]
const secondPaths = [
  [5, 11, 10, 16, 17, 23, 29, 35], [22, 28, 34, 33, 27, 21], [15, 9, 8, 7, 13],
  [31, 32, 26, 20, 14], [30, 24, 25, 19, 18], [12, 6, 0, 1], [2, 3, 4],
]

function puzzle(id: string, name: string, theme: string, answers: string[], wordPaths: number[][]): TrailPuzzle {
  const letters = Array<string>(36).fill('')
  const words = answers.map((word, index) => {
    const cells = wordPaths[index]
    cells.forEach((cell, letter) => { letters[cell] = word[letter] })
    return { word, cells, special: index === 0 }
  })
  return { id, name, theme, rows: Array.from({ length: 6 }, (_, row) => letters.slice(row * 6, row * 6 + 6).join('')), words }
}

export const winterTrailPuzzles: TrailPuzzle[] = [
  puzzle('winter-days', 'Winter Days', 'What might you see or wear on a winter day?',
    ['SNOWFALL', 'WIND', 'SCARF', 'COAT', 'MITTS', 'TEA', 'COLD', 'FOX'], paths),
  puzzle('celebrations', 'Winter Celebrations', 'Find words for a cozy winter celebration.',
    ['HOLIDAYS', 'LIGHTS', 'BELLS', 'PARTY', 'COCOA', 'GIFT', 'JOY'], secondPaths),
]
