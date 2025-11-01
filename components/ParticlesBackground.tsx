'use client'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { useEffect, useState } from 'react'
import { loadSlim } from '@tsparticles/slim'

export default function ParticlesBackground() {
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setInit(true))
  }, [])

  if (!init) return null

  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 -z-10"
      options={{
        background: { color: { value: '#0a0a0a' } },
        fpsLimit: 60,
        detectRetina: true,
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'repulse' },
            resize: { enable: true },
          },
          modes: { repulse: { distance: 100, duration: 0.4 } },
        },
        particles: {
          number: { value: 200, density: { enable: true } },
          color: { value: '#7aa2ff' },
          links: {
            enable: true,
            color: '#7aa2ff',
            distance: 140,
            opacity: 0.2,
            width: 1,
          },
          move: {
            enable: true,
            speed: 0.5,
            random: true,
            outModes: { default: 'out' },
          },
          opacity: {
            value: 0.45,
            animation: { enable: true, speed: 0.6, startValue: 'random' },
          },
          size: {
            value: { min: 1, max: 5 },
            animation: { enable: true, speed: 1.2 },
          },
          shape: { type: 'circle' },
        },
        responsive: [
          {
            maxWidth: 768,
            options: {
              particles: {
                number: { value: 40 },
                links: { distance: 110, opacity: 0.16 },
                move: { speed: 0.4 },
              },
            },
          },
        ],
        reduceDuplicates: true,
      }}
    />
  )
}
