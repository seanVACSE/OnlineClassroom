import { ArrowLeft, Grid2X2, Paintbrush, Waypoints } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import type { TracingAssignment } from '../../data/tracingAssets'
import drawing from '../../assets/winter/drawing.svg'
import drawingIcon from '../../assets/winter/winterDrawing.png'
import crosswordIcon from '../../assets/winter/crossPuzzle.png'
import wordTrailsIcon from '../../assets/winter/wordStrings.png'
import foxImage from '../../assets/winter/Fox-in-the-Snow.png'
import sleddingImage from '../../assets/winter/Sledding-Hill.png'
import snowDayImage from '../../assets/winter/Winter-Snow-Day.png'
import { TracingWorkspace } from '../tracing/TracingWorkspace'
import '../tracing/Tracing.css'
import '../thanksgiving/Thanksgiving.css'

const winterDrawings: { slug: string; label: string; assignment: TracingAssignment }[] = [
  { slug: 'blank', label: 'Blank Page', assignment: {
    id: 'winter-drawing', name: 'Winter Drawing', images: [{ fileName: 'winter-drawing', url: drawing }],
  } },
  { slug: 'fox-in-the-snow', label: 'Fox in the Snow', assignment: {
    id: 'winter-fox-in-the-snow', name: 'Winter Drawing - Fox in the Snow', images: [{ fileName: 'Fox-in-the-Snow.png', url: foxImage }],
  } },
  { slug: 'sledding-hill', label: 'Sledding Hill', assignment: {
    id: 'winter-sledding-hill', name: 'Winter Drawing - Sledding Hill', images: [{ fileName: 'Sledding-Hill.png', url: sleddingImage }],
  } },
  { slug: 'winter-snow-day', label: 'Winter Snow Day', assignment: {
    id: 'winter-snow-day', name: 'Winter Drawing - Winter Snow Day', images: [{ fileName: 'Winter-Snow-Day.png', url: snowDayImage }],
  } },
]

export function WinterPage() {
  return <main className="tracing-page thanksgiving-page">
    <header className="tracing-banner" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/tracing/banner.png")` }}>
      <Link className="back-link" to="/"><ArrowLeft size={17} /> Back</Link>
      <h1 className="tracing-banner-title">Winter</h1>
    </header>
    <section className="thanksgiving-content" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/home/background.png")` }}>
      <h2>Choose an activity</h2>
      <div className="tracing-assignment-grid thanksgiving-activity-grid">
        <Link className="tracing-assignment-link" to="/tools/winter/drawing">
          <span className="tracing-assignment-image"><Paintbrush size={64} aria-hidden="true" /><img src={drawingIcon} alt="" /></span>
          <span className="tracing-assignment-title">Winter Drawing</span>
        </Link>
        <Link className="tracing-assignment-link" to="/tools/winter/crossword">
          <span className="tracing-assignment-image"><Grid2X2 size={76} strokeWidth={1.5} aria-hidden="true" /><img src={crosswordIcon} alt="" /></span>
          <span className="tracing-assignment-title">Crossword 2–3</span>
        </Link>
        <Link className="tracing-assignment-link" to="/tools/winter/crossword-4-6">
          <span className="tracing-assignment-image"><Grid2X2 size={76} strokeWidth={1.5} aria-hidden="true" /><img src={crosswordIcon} alt="" /></span>
          <span className="tracing-assignment-title">Crossword 4–6</span>
        </Link>
        <Link className="tracing-assignment-link" to="/tools/winter/word-trails">
          <span className="tracing-assignment-image"><Waypoints size={76} strokeWidth={1.5} aria-hidden="true" /><img src={wordTrailsIcon} alt="" /></span>
          <span className="tracing-assignment-title">Word Trails</span>
        </Link>
      </div>
    </section>
  </main>
}

export function WinterDrawingPage() {
  return <main className="tracing-page thanksgiving-page">
    <header className="tracing-banner" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/tracing/banner.png")` }}>
      <Link className="back-link" to="/tools/winter"><ArrowLeft size={17} /> Back to Winter</Link>
      <h1 className="tracing-banner-title">Winter Drawing</h1>
    </header>
    <section className="thanksgiving-content" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/home/background.png")` }}>
      <h2>Choose a picture</h2>
      <div className="tracing-assignment-grid thanksgiving-activity-grid">
        {winterDrawings.map(({ slug, label, assignment }) => <Link className="tracing-assignment-link" to={`/tools/winter/drawing/${slug}`} key={slug}>
          <span className="tracing-assignment-image">
            <Paintbrush size={64} aria-hidden="true" />
            {slug !== 'blank' && <img src={assignment.images[0].url} alt="" />}
          </span>
          <span className="tracing-assignment-title">{label}</span>
        </Link>)}
      </div>
    </section>
  </main>
}

export function WinterWorkspace() {
  const { drawingId } = useParams()
  const drawingChoice = winterDrawings.find(({ slug }) => slug === drawingId)
  if (!drawingChoice) return <Navigate to="/tools/winter/drawing" replace />
  return <TracingWorkspace key={drawingChoice.assignment.id} winterAssignment={drawingChoice.assignment} />
}
