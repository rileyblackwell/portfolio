import type { CSSProperties } from 'react'
import { computerLabels } from '../content'

const PHOTO = { src: '/breadboard-running.webp', width: 1512, height: 1340 }

/**
 * The finished computer with its parts named. On wide screens the captions sit beside the photo
 * with a line to each part. On small screens numbers on the photo match the list below it.
 */
export default function LabelledPhoto() {
  return (
    <figure className="labelled">
      <div className="labelled-photo">
        <img
          {...PHOTO}
          alt="The finished computer from above, spread over more than a dozen breadboards, with lights lit across it and 189 on its display"
        />
        {computerLabels.map(({ name, side, x, y }, i) => (
          <span
            key={name}
            className={`marker marker-${side}`}
            style={place(x, y)}
            aria-hidden="true"
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol>
        {computerLabels.map(({ name, text, side, x, y }) => (
          <li key={name} className={`label label-${side}`} style={place(x, y)}>
            <strong>{name}</strong> <span>{text}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

/** Turns a position in photo pixels into percentages, so it holds at any size. */
function place(x: number, y: number) {
  return {
    '--x': `${(x / PHOTO.width) * 100}%`,
    '--y': `${(y / PHOTO.height) * 100}%`,
  } as CSSProperties
}
