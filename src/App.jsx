
import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'

export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const [started, setStarted] = useState(false)
  const [music, setMusic] = useState(null)

  useEffect(() => {
    loadFonts().then((stacks) => {
      const atlas = buildAtlas(languages, stacks)
      const small = Math.min(window.innerWidth, window.innerHeight) < 700
      const flower = buildFlower(atlas.entries, {
        density: small ? 0.6 : 1,
      })
      setData({ atlas, flower })
    })

    const onKey = (e) =>
      (e.key === 'r' || e.key === 'R') &&
      setPlayId((n) => n + 1)

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!started) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        background: '#070306',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: '#ffe6ee',
        fontFamily: 'Georgia, serif',
        padding: '24px',
        boxSizing: 'border-box',
      }}>
        <div style={{
          fontSize: 'clamp(30px, 6vw, 48px)',
          marginBottom: '22px',
          color: '#ffb3c8',
        }}>
          For my Puchhu ♡
        </div>

        <p style={{
          fontSize: 'clamp(20px, 4vw, 26px)',
          lineHeight: 1.8,
          maxWidth: '460px',
          color: '#f5dce5',
          marginBottom: '35px',
        }}>
          A beautiful flower for my pucchu 🌸
        </p>

        <button
          onClick={() => {
  const audio = new Audio(`${import.meta.env.BASE_URL}song.mp3`)
  audio.loop = true
  audio.volume = 0.5

  audio.play()
  setMusic(audio)
  setStarted(true)
}}
          style={{
            background: 'transparent',
            color: '#ffb3c8',
            border: '1px solid #ffb3c8',
            borderRadius: '30px',
            padding: '13px 32px',
            fontSize: '16px',
            cursor: 'pointer',
            letterSpacing: '1px',
          }}
        >
          Open your surprise ♡
        </button>
      </div>
    )
  }

  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}
    >
      {data && (
        <Experience
          key={playId}
          atlas={data.atlas}
          flower={data.flower}
          playId={playId}
        />
      )}
    </Canvas>
  )
}
