import { predictorStats } from '../content'

export default function PredictorStats() {
  return (
    <div className="columns stats">
      {predictorStats.map(({ value, label }) => (
        <p key={value}>
          <strong>{value}</strong> {label}
        </p>
      ))}
    </div>
  )
}
