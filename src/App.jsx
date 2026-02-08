import React, { useState, useRef, useCallback, useEffect } from 'react'
import Celebration from './components/Celebration.jsx'
import './App.css'

function App() {
  const [accepted, setAccepted] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [noPos, setNoPos] = useState(null)
  const [sadCats, setSadCats] = useState([])
  const noButtonRef = useRef(null)
  const isMoving = useRef(false)

  // Sad cat images (5 images)
  const sadCatImages = [
    '/assets/sad/1.jpg',
    '/assets/sad/2.jpg',
    '/assets/sad/3.jpg',
    '/assets/sad/4.jpg',
    '/assets/sad/5.jpg',
  ]

  const noTexts = [
    "No 😢",
    "Are you sure? 🥺",
    "Really sure? 😭",
    "Please?? 💔",
    "Pretty please?? 🙏",
    "With a cherry on top? 🍒",
    "Don't do this to me 😩",
    "I'll be so sad 😿",
    "I'll cry... 😢💧",
    "PLEASEEEEE 😭😭",
    "I'm literally begging 🧎",
    "My heart can't take it 💔💔",
    "You're breaking my heart 😭💔",
    "I'll do anything!! 🥺🙏",
    "PRETTY PRETTY PLEASE 🌹",
    "I'll buy you food 🍕🍟",
    "I'll give you all my hoodies 👕",
    "Think about the memories 🥺",
    "I promise to be the best! 💯",
    "Last chance... please? 😢❤️",
    "OK I'M NOT GIVING UP 😤❤️",
    "NEVER GONNA GIVE YOU UP 🎵",
    "Just click Yes already! 😂❤️",
    "The Yes button is right there → 👉",
    "I'LL WAIT FOREVER ⏳❤️",
  ]

  const yesTexts = [
    "Yes! 💕",
    "YES! 💖",
    "YES!! 💗",
    "YES!!! 💝",
    "YESSS!!!! 💘",
    "YESSSSSS! 💕💕",
    "SAY YES!! 💖💖",
    "CLICK ME!! 💗💗💗",
    "YESYESYES! 💝💝💝",
    "👉 YES 👈",
    "💕 YEEEES 💕",
    "ABSOLUTELY YES! 🎉",
    "YES PLEASE!! ❤️‍🔥",
    "100% YES!! 💯❤️",
    "YES YES YES!! 🥰",
  ]

  // Generate position avoiding center
  const getRandomEdgePosition = useCallback(() => {
    const padding = 20
    const imgSize = 100
    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    const avoidRadius = 200

    let x, y, attempts = 0

    do {
      const edge = Math.floor(Math.random() * 4)
      
      switch(edge) {
        case 0: // Top
          x = padding + Math.random() * (window.innerWidth - imgSize - padding * 2)
          y = padding + Math.random() * 120
          break
        case 1: // Right
          x = window.innerWidth - imgSize - padding - Math.random() * 150
          y = padding + Math.random() * (window.innerHeight - imgSize - padding * 2)
          break
        case 2: // Bottom
          x = padding + Math.random() * (window.innerWidth - imgSize - padding * 2)
          y = window.innerHeight - imgSize - padding - Math.random() * 120
          break
        case 3: // Left
          x = padding + Math.random() * 150
          y = padding + Math.random() * (window.innerHeight - imgSize - padding * 2)
          break
        default:
          x = padding
          y = padding
      }

      attempts++
      const distFromCenter = Math.sqrt(Math.pow(x + imgSize/2 - centerX, 2) + Math.pow(y + imgSize/2 - centerY, 2))
      
      if (distFromCenter > avoidRadius || attempts > 20) break
    } while (true)

    return { x, y }
  }, [])

  // Add sad cat when No button escapes
  const addSadCat = useCallback(() => {
    const pos = getRandomEdgePosition()
    const rotation = -30 + Math.random() * 60
    const scale = 0.6 + Math.random() * 0.5
    const flipX = Math.random() > 0.5
    const randomImage = sadCatImages[Math.floor(Math.random() * sadCatImages.length)]

    const newCat = {
      id: Date.now() + Math.random(),
      x: pos.x,
      y: pos.y,
      rotation,
      scale,
      flipX,
      image: randomImage,
    }

    setSadCats(prev => [...prev.slice(-12), newCat])
  }, [getRandomEdgePosition, sadCatImages])

  const getRandomPosition = useCallback((avoidX, avoidY) => {
    const padding = 30
    const btnWidth = 180
    const btnHeight = 60
    const maxX = window.innerWidth - btnWidth - padding
    const maxY = window.innerHeight - btnHeight - padding
    let newX, newY, attempts = 0

    do {
      newX = padding + Math.random() * (maxX - padding)
      newY = padding + Math.random() * (maxY - padding)
      attempts++
      const dist = Math.sqrt(
        Math.pow(newX - (avoidX || 0), 2) +
        Math.pow(newY - (avoidY || 0), 2)
      )
      if (dist > 200 || attempts > 30) break
    } while (true)

    return { x: newX, y: newY }
  }, [])

  const escapeNoButton = useCallback(() => {
    if (isMoving.current) return
    isMoving.current = true

    const currentX = noPos ? noPos.x : 0
    const currentY = noPos ? noPos.y : 0
    const newPos = getRandomPosition(currentX, currentY)

    setNoPos(newPos)
    setNoCount(prev => prev + 1)
    addSadCat()

    setTimeout(() => {
      isMoving.current = false
    }, 50)
  }, [noPos, getRandomPosition, addSadCat])

  // Mouse proximity detection
  useEffect(() => {
    if (noPos === null) return

    const handleMouseMove = (e) => {
      if (!noButtonRef.current || isMoving.current) return

      const btn = noButtonRef.current.getBoundingClientRect()
      const btnCenterX = btn.left + btn.width / 2
      const btnCenterY = btn.top + btn.height / 2

      const distance = Math.sqrt(
        Math.pow(e.clientX - btnCenterX, 2) +
        Math.pow(e.clientY - btnCenterY, 2)
      )

      if (distance < 130) {
        escapeNoButton()
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [escapeNoButton, noPos])

  // Touch proximity for mobile
  useEffect(() => {
    if (noPos === null) return

    const handleTouchMove = (e) => {
      if (!noButtonRef.current || isMoving.current) return
      const touch = e.touches[0]
      if (!touch) return

      const btn = noButtonRef.current.getBoundingClientRect()
      const btnCenterX = btn.left + btn.width / 2
      const btnCenterY = btn.top + btn.height / 2

      const distance = Math.sqrt(
        Math.pow(touch.clientX - btnCenterX, 2) +
        Math.pow(touch.clientY - btnCenterY, 2)
      )

      if (distance < 100) {
        escapeNoButton()
      }
    }

    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    return () => window.removeEventListener('touchmove', handleTouchMove)
  }, [escapeNoButton, noPos])

  const getYesButtonSize = () => {
    return 1 + Math.min(noCount * 0.12, 1.5)
  }

  const getNoButtonText = () => {
    if (noCount < noTexts.length) {
      return noTexts[noCount]
    }
    return noTexts[noTexts.length - 1]
  }

  const getYesButtonText = () => {
    if (noCount < yesTexts.length) {
      return yesTexts[noCount]
    }
    return yesTexts[yesTexts.length - 1]
  }

  if (accepted) {
    return <Celebration />
  }

  const isFloating = noPos !== null

  return (
    <div className="app">
      {/* Background stars */}
      <div className="stars-container">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Floating hearts background */}
      <div className="hearts-bg">
        {[...Array(15)].map((_, i) => (
          <span
            key={i}
            className="bg-heart"
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${15 + Math.random() * 20}px`,
              animationDuration: `${6 + Math.random() * 6}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {['❤️', '💕', '💗', '💖', '💝'][i % 5]}
          </span>
        ))}
      </div>

      {/* Sad cats appearing on No attempts */}
      {sadCats.map((cat) => (
        <img
          key={cat.id}
          src={cat.image}
          alt="Sad cat"
          className="sad-cat"
          style={{
            left: `${cat.x}px`,
            top: `${cat.y}px`,
            transform: `rotate(${cat.rotation}deg) scale(${cat.scale}) scaleX(${cat.flipX ? -1 : 1})`,
          }}
        />
      ))}

      {/* Main content */}
      <div className="main-content">
        <span className={`main-emoji ${noCount > 0 ? 'shake' : 'bounce'}`}>
          {noCount === 0 ? '🥰' :
           noCount < 3 ? '🥺' :
           noCount < 6 ? '😢' :
           noCount < 10 ? '😭' :
           noCount < 15 ? '💔' : '😩💔'}
        </span>

        <h1 className="question">
         Are you willing to spend your life with me?
I know the road ahead won’t always be easy, but I promise to stand by you through every challenge and every win. I want to grow with you, support you, and build something real together — a life full of love, laughter, and meaning. I want to make memories with you, explore the world side by side, and create a future we’re proud of.

So with everything I feel, I’m asking you — will you choose me, today and always?

          Will You Be My Valentine Gujiya?
        </h1>

        {noCount > 0 && (
          <p className="begging-text">
            {noTexts[Math.min(noCount - 1, noTexts.length - 1)]}
          </p>
        )}

        <div className="buttons-container">
          <button
            className="yes-btn"
            onClick={() => setAccepted(true)}
            style={{
              padding: `${18 * getYesButtonSize()}px ${45 * getYesButtonSize()}px`,
              fontSize: `${1.1 * getYesButtonSize()}rem`,
            }}
          >
            {getYesButtonText()}
          </button>

          {!isFloating && (
            <button
              ref={noButtonRef}
              className="no-btn"
              onClick={(e) => {
                e.preventDefault()
                escapeNoButton()
              }}
              onMouseEnter={escapeNoButton}
              onTouchStart={(e) => {
                e.preventDefault()
                escapeNoButton()
              }}
            >
              No 😢
            </button>
          )}
        </div>
      </div>

      {isFloating && (
        <button
          ref={noButtonRef}
          className="no-btn floating"
          onClick={(e) => {
            e.preventDefault()
            escapeNoButton()
          }}
          onMouseEnter={escapeNoButton}
          onTouchStart={(e) => {
            e.preventDefault()
            escapeNoButton()
          }}
          style={{
            left: `${noPos.x}px`,
            top: `${noPos.y}px`,
            transform: `scale(${Math.max(0.4, 1 - noCount * 0.03)})`,
            opacity: Math.max(0.4, 1 - noCount * 0.02),
          }}
        >
          {getNoButtonText()}
        </button>
      )}
    </div>
  )
}

export default App