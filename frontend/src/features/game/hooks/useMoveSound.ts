import { useEffect, useRef } from 'react'

const soundDurationSeconds = 0.07

function playWoodenKnock(audioContext: AudioContext) {
  const sampleCount = Math.floor(audioContext.sampleRate * soundDurationSeconds)
  const audioBuffer = audioContext.createBuffer(1, sampleCount, audioContext.sampleRate)
  const samples = audioBuffer.getChannelData(0)
  for (let sampleIndex = 0; sampleIndex < sampleCount; sampleIndex += 1) {
    samples[sampleIndex] = (Math.random() * 2 - 1) * Math.exp((-sampleIndex / sampleCount) * 7)
  }
  const noiseSource = new AudioBufferSourceNode(audioContext, { buffer: audioBuffer })
  const woodFilter = new BiquadFilterNode(audioContext, { type: 'bandpass', frequency: 850, Q: 2.5 })
  const volume = new GainNode(audioContext, { gain: 0.9 })
  noiseSource.connect(woodFilter).connect(volume).connect(audioContext.destination)
  noiseSource.start()
}

export function useMoveSound(playedMoveCount: number) {
  const audioContextReference = useRef<AudioContext | null>(null)

  useEffect(() => {
    if (playedMoveCount === 0 || typeof AudioContext === 'undefined') return
    audioContextReference.current ??= new AudioContext()
    playWoodenKnock(audioContextReference.current)
  }, [playedMoveCount])

  useEffect(
    () => () => {
      void audioContextReference.current?.close()
      audioContextReference.current = null
    },
    [],
  )
}
