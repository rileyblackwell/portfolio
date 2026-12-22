import { LETTERS, useBreadboard } from './useBreadboard'

const BIT_ORDER = [7, 6, 5, 4, 3, 2, 1, 0]

/** Jumper wires, each plugged into the board at both ends. Drawn in a 1000 by 100 box. */
const WIRES = [
  { color: 'yellow', path: 'M70 12C70 88 330 104 330 12' },
  { color: 'red', path: 'M610 12C610 104 910 96 910 12' },
  { color: 'blue', path: 'M250 12C250 124 730 112 730 12' },
]

const toCharacter = (byte: number) =>
  byte > 32 && byte < 127 ? String.fromCharCode(byte) : ''

export default function Breadboard() {
  const { bytes, loadingLetter, running, typed, toggleRunning, spell, flipBit } = useBreadboard()

  return (
    <>
      <div className="board board-holes">
        <div className="letters">
          {bytes.map((byte, letter) => (
            <div className="letter" key={letter}>
              <div className="display">{loadingLetter === letter ? '' : toCharacter(byte)}</div>
              <div className="bits">
                {BIT_ORDER.map((bit) => {
                  const on = Boolean((byte >> bit) & 1)
                  return (
                    <button
                      key={bit}
                      type="button"
                      className="bit"
                      aria-label={`Letter ${letter + 1}, bit ${bit}`}
                      aria-pressed={on}
                      onClick={() => flipBit(letter, bit)}
                    >
                      <span className={on ? 'led led-on' : 'led'} />
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <svg className="wires" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          {WIRES.map(({ color, path }) => (
            <g key={color}>
              <path className="wire-edge" d={path} />
              <path className={`wire-${color}`} d={path} />
            </g>
          ))}
        </svg>
      </div>
      <div className="controls">
        <button type="button" onClick={toggleRunning}>
          {running ? 'Pause' : 'Play'}
        </button>
        <label>
          Spell a word
          <input
            type="text"
            maxLength={LETTERS}
            placeholder="HELLO"
            autoComplete="off"
            value={typed}
            onChange={(event) => spell(event.target.value)}
          />
        </label>
        <span>Eight lights spell each letter in binary. Tap one to flip it.</span>
      </div>
    </>
  )
}
