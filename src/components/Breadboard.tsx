import { LETTERS, useBreadboard } from './useBreadboard'

const BIT_ORDER = [7, 6, 5, 4, 3, 2, 1, 0]

const toCharacter = (byte: number) =>
  byte > 32 && byte < 127 ? String.fromCharCode(byte) : ''

export default function Breadboard() {
  const { bytes, loadingLetter, running, typed, toggleRunning, spell, flipBit } = useBreadboard()

  return (
    <>
      <div className="board board-holes">
        <div className="rail" />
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
        <div className="rail" />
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
        <span>Eight lights spell each letter in binary. Tap one to flip its bit.</span>
      </div>
    </>
  )
}
