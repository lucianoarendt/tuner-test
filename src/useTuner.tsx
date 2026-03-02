import { useEffect, useRef, useState } from "react"

const NOTE_STRINGS = [
  "C", "C#", "D", "D#", "E", "F",
  "F#", "G", "G#", "A", "A#", "B"
]

export function useTuner() {
  const [note, setNote] = useState<string | null>(null)
  const [frequency, setFrequency] = useState<number | null>(null)
  const [cents, setCents] = useState<number>(0)

  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const bufferRef = useRef<Float32Array<ArrayBuffer> | null>(null)
  const smoothFreqRef = useRef<number | null>(null)

  useEffect(() => {
    start()
  }, [])

  function getRMS(buffer: Float32Array) {
    let sum = 0
    for (let i = 0; i < buffer.length; i++) {
        sum += buffer[i] * buffer[i]
    }
    return Math.sqrt(sum / buffer.length)
  }


  async function start() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

    const audioContext = new AudioContext()
    const source = audioContext.createMediaStreamSource(stream)
    const analyser = audioContext.createAnalyser()

    analyser.fftSize = 2048
    const bufferLength = analyser.fftSize
    const buffer: Float32Array<ArrayBuffer> = new Float32Array(bufferLength)

    source.connect(analyser)

    audioContextRef.current = audioContext
    analyserRef.current = analyser
    bufferRef.current = buffer

    update()
  }

  function autoCorrelate(buffer: Float32Array, sampleRate: number): number {
    const SIZE = buffer.length

    // Compute the root mean square (RMS) of the buffer to check if it's silent
    const rms = getRMS(buffer)
    if (rms < 0.02) return -1

    let bestOffset = -1
    let bestCorrelation = 0

    for (let offset = 8; offset < SIZE / 2; offset++) {
        let correlation = 0

        for (let i = 0; i < SIZE / 2; i++) {
        correlation += buffer[i] * buffer[i + offset]
        }

        correlation = correlation / (SIZE / 2)

        if (correlation > bestCorrelation) {
        bestCorrelation = correlation
        bestOffset = offset
        }
    }

    if (bestCorrelation > 0.01 && bestOffset !== -1) {
        return sampleRate / bestOffset
    }

    return -1
  }


  function update() {
    requestAnimationFrame(update)

    const analyser = analyserRef.current
    const buffer = bufferRef.current
    const audioContext = audioContextRef.current

    if (!analyser || !buffer || !audioContext) return

    analyser.getFloatTimeDomainData(buffer)

    const freq = autoCorrelate(buffer, audioContext.sampleRate)

    if (freq !== -1) {
      const prev = smoothFreqRef.current

      const smoothed =
        prev == null ? freq : prev * 0.8 + freq * 0.2

      smoothFreqRef.current = smoothed
      setFrequency(smoothed)

      const noteNumber = 12 * (Math.log2(smoothed / 440)) + 69
      const rounded = Math.round(noteNumber)

      const noteIndex = ((rounded % 12) + 12) % 12
      const noteName = NOTE_STRINGS[noteIndex]

      const centsDiff = Math.floor((noteNumber - rounded) * 100)

      setNote(noteName)
      setCents(centsDiff)
    }
  }

  return { note, frequency, cents }
}
