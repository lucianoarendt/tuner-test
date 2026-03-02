import { useTuner } from "./useTuner"

export default function App() {
  const { note, frequency, cents } = useTuner()

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      right: 0,
      left: 0,
      top: 0,
      bottom: 0,
      position: "absolute",
    }}>
      <h1>Web Tuner MVP</h1>

      <h2 style={{ fontSize: 80 }}>
        {note ?? "--"}
      </h2>

      <p>
        {frequency ? frequency.toFixed(2) + " Hz" : ""}
      </p>

      <p style={{
        fontSize: 24,
        color: Math.abs(cents) < 5 ? "green" : "red"
      }}>
        {cents} cents
      </p>
    </div>
  )
}
