import type { TrailPuzzle } from '../thanksgiving/wordTrailsData'

// Each path fills its cells in order; together the paths use every letter.
const paths = [
  [12, 7, 14, 9, 16, 11], [0, 6, 1, 2, 3, 4], [5, 10, 17, 23, 29],
  [35, 34, 33, 28], [22, 15, 8, 13, 18], [24, 30, 31], [32, 27, 21, 20], [19, 26, 25],
]
const secondPaths = [
  [4, 9, 16, 21, 28, 33], [5, 11, 10, 17, 23, 22], [29, 35, 34, 27, 32, 31, 30],
  [24, 18, 25, 26, 19], [12, 6, 0, 1, 2], [3, 8, 7, 13], [20, 15, 14],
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
    ['WINTER', 'MITTEN', 'SCARF', 'SNOW', 'BOOTS', 'ICE', 'COLD', 'SKI'], paths),
  puzzle('celebrations', 'Winter Celebrations', 'Find words for a cozy winter celebration.',
    ['CHEERS', 'LIGHTS', 'HOLIDAY', 'PARTY', 'COCOA', 'GIFT', 'JOY'], secondPaths),
]
