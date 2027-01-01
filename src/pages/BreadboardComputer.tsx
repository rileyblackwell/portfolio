import LabelledPhoto from '../components/LabelledPhoto'
import ProjectPage from '../components/ProjectPage'
import { computerParts, links } from '../content'

export default function BreadboardComputer() {
  return (
    <ProjectPage
      title="8-bit breadboard computer"
      intro="A working, programmable computer made from discrete logic chips. No microprocessor, just gates, flip-flops, memory chips and a lot of hand-cut wire."
      picture={<LabelledPhoto />}
    >
      <section>
        <div className="words">
          <h2>Built and wired by hand</h2>
          <p>
            Nothing is hidden. Every register and every control signal has its own lights, so you
            can read the machine’s state straight off the board.
          </p>
          <p>
            In the photo, A holds 189 and B holds 1. The ALU between them already shows their sum,
            190, in binary. The display reads 189, the value in A.
          </p>
          <p>
            I built it by hand following{' '}
            <a href={links.benEater}>Ben Eater’s 8-bit computer design</a>. It keeps its program in
            memory and can jump based on a result, which makes it a Turing-complete, stored-program
            computer. I wrote machine-code programs for it and checked them cycle by cycle on the
            finished hardware.
          </p>
        </div>
      </section>

      <section>
        <div className="words">
          <h2>It starts with the clock</h2>
          <p>
            This is the clock module on its own. Every part of the computer moves in step with its
            pulse.
          </p>
          <p>
            A 555 timer makes the pulse and the blue dial sets its speed. A button steps through
            one tick at a time, slow enough to follow a program by eye.
          </p>
        </div>
        <figure style={{ maxWidth: 800 }}>
          <video
            src="/breadboard-clock.mp4"
            poster="/breadboard-clock.webp"
            width={960}
            height={720}
            controls
            playsInline
            preload="none"
            aria-label="The clock module, its blue light blinking on and off"
          />
          <figcaption>The clock module’s blue light flashes with each pulse. 16 seconds, no sound.</figcaption>
        </figure>
      </section>

      <section>
        <div className="words">
          <h2>What each module does</h2>
        </div>
        <ul className="chips">
          {computerParts.map(({ name, text }) => (
            <li key={name}>
              <h3 className="chip">{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="words">
          <h2>How one instruction runs</h2>
        </div>
        <ol className="board cycle">
          <li>The program counter puts the next address on the bus.</li>
          <li>RAM answers with the byte stored there, and the counter moves on by one.</li>
          <li>The control logic reads the first four bits to see which instruction it is.</li>
          <li>It switches on the right signals, tick by tick, until the work is done.</li>
        </ol>
      </section>

      <section>
        <div className="words">
          <h2>Watch it run</h2>
          <p>
            The blue light at the top is the clock. Each flash moves the whole computer on by one
            step.
          </p>
          <p>
            The row of blue lights at the bottom shows the control signals. Two come on to pick an
            address in memory, then three to fetch the instruction stored there. Then the row goes
            dark until the next one.
          </p>
        </div>
        <figure style={{ maxWidth: 760 }}>
          <video
            src="/breadboard-running.mp4"
            poster="/breadboard-running-video.webp"
            width={1080}
            height={960}
            controls
            playsInline
            preload="none"
            aria-label="The whole computer running, its clock and control lights flashing in turn"
          />
          <figcaption>The finished computer, stepping through instructions. 11 seconds, no sound.</figcaption>
        </figure>
      </section>
    </ProjectPage>
  )
}
