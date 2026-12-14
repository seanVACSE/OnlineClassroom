THis is our read me!

## Thanksgiving

The Thanksgiving section contains Disguise a Turkey. Selecting it opens the tracing workspace directly with `src/assets/thanksgiving/turkeys/Turkey.png` as the background. `turkeyLogo.webp` is used for the Thanksgiving buttons. Rebuild and deploy after changing either image. Keep the drawing filename unchanged while students are working, since saved work is tied to the filename.

Students draw over the turkey using the tracing tools and complete the three writing prompts. Fullscreen focuses on drawing; exit fullscreen to see the writing prompts again. Submit sends a PDF containing the drawing and writing using the existing tracing submission system; the student's name is entered in the submission dialog. Drawing and writing are saved locally on the device, not separately per student. Use Start over to clear both between students on shared devices.

Crossword 2–3 has 12 Thanksgiving and fall-themed words. Choose an Across or Down clue (or tap a square), type the whole word, and check it. Correct words appear in the grid, including shared letters; incorrect answers can be retried. Select a shared square again to switch clues. On narrow screens, swipe the grid sideways to see it all. Progress lasts until the activity is left; Start over clears the puzzle.

Crossword 4–6 has 20 more challenging Thanksgiving and fall-themed words and uses the same controls. Students can submit their current progress using their name; the existing tracing submission system receives a PDF with the grid, solved letters, clues, and progress count. Unsolved answers are not included. Crossword progress lasts until the activity is left.

Word Trails has Thanksgiving Foods and Fall Things puzzles. Drag through adjacent letters (including diagonally), or tap letters in order and choose Check word. Tap the previous letter to undo a step; tap the last letter again to check. Find every theme word and the special edge-to-edge word. Each letter belongs to one word. A starting-letter hint is available, and each puzzle's progress lasts until the activity is left.

## Winter

Winter includes two winter-themed crosswords (15 words for grades 2–3 and 20 for grades 4–6), two Word Trails puzzles, and a drawing activity with three writing prompts. The games work like their Thanksgiving counterparts; the grades 4–6 crossword and the drawing can be submitted as PDFs. Drawing and writing are saved locally on the device; use Start over between students on a shared device.

Winter Drawing offers a blank page and three coloring pictures: Fox in the Snow, Sledding Hill, and Winter Snow Day. Choose a picture to draw and write about it; each picture keeps its own locally saved drawing and writing. The blank page retains its previous saved work. Submit sends the selected picture and its writing as a PDF; Start over clears only that picture and writing.

The coloring backgrounds are PNGs rendered from the PDFs in `src/assets/winter`. The workspace cannot use PDFs directly. To change a design, export the page as a PNG and update the corresponding import in `src/tools/winter/Winter.tsx`; keep its assignment ID and `fileName` value unchanged to preserve saved student work. Rebuild and deploy after changing an image.

The Winter activity buttons use `src/assets/winter/winterDrawing.png` for drawing, `src/assets/winter/crossPuzzle.png` for both crosswords, and `src/assets/winter/wordStrings.png` for Word Trails. Rebuild and deploy after changing an icon.

## Shape Playground

Select a shape or text and drag its round handles to resize it, or drag the handle above it to rotate it. The handles have larger touch targets to make them easier to use on a touchscreen. Choose Text to add words, then edit them in the text field; use the color palette to change the selected text's color.

Choose Free Design for the open canvas, or choose Kindergarten, Grade 1, Grade 2, or Grade 3 for activities. All four grades include the same ten-question games for counting scattered shapes (including matching both shape and color) and completing shape patterns, plus a six-round Shape Sort game. In Shape Sort, drag each shape to the group matching its shape or color, or select a shape and then its group by touch, mouse, or keyboard. Incorrect answers can be retried; use Next to advance after a correct answer. Grades 2 and 3 also include Create a Nametag, a canvas for making a nametag with shapes and text. Nametag and Free Design canvases are saved separately on the device.

Kindergarten includes Color by Number: choose a color from the number key, then tap matching numbered sections to fill them. Complete each picture to unlock the next; progress lasts until the activity is left.

Kindergarten also includes Shape Templates, with three pictures to build. Add shapes from the palette, drag them over the dotted outlines, and use their handles to resize or rotate them yourself. Choose any colors, and use the template controls to switch pictures or clear a canvas. Swipe the picture sideways on narrow screens. Each picture keeps its shapes until the activity is left.

Math Mystery Picture: Addition is a Grade 1 addition game, with one easy picture followed by four medium pictures, including penguins on ice and a sea turtle reef. Select a picture or background section and choose an answer from the number pad (or use the number keys). After an incorrect answer, wait five seconds before trying another problem or answer. A correct answer displays its number on the uncolored section; choose the matching color from the key and tap the section to color it. Incorrect colors do not fill the section. All addends and sums are from 0 to 9. Color every section to unlock the next picture; use Previous picture to revisit earlier work or Play this picture again to restart it. Progress lasts until the activity is left.