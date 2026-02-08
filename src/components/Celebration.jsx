import React, { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'

const Celebration = () => {
  const [showContent, setShowContent] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [currentMessage, setCurrentMessage] = useState(0)

  const messages = [
    "You just made me the happiest person alive! 🥰",
    "I promise to make every day special for you 💕",
    "Can't wait for all our adventures together! 🌟",
    "You + Me = Forever ❤️",
  ]

  // Happy cat images (3 images)
  const happyCatImages = [
    '/assets/happy/1.jpg',
    '/assets/happy/2.jpg',
    '/assets/happy/3.jpg',
  ]

  // Generate happy cats for the circle - using all 3 images multiple times
  const happyCatsCount = 12
  const happyCats = [...Array(happyCatsCount)].map((_, i) => ({
    id: i,
    angle: (360 / happyCatsCount) * i,
    delay: i * 0.08,
    size: 55 + Math.random() * 25,
    image: happyCatImages[i % happyCatImages.length],
    flipX: Math.random() > 0.5,
  }))

  useEffect(() => {
    const colors = ['#ff1493', '#ff69b4', '#ff85c8', '#ffb6c1', '#fff', '#ffd700']

    // Big burst
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
      colors,
      startVelocity: 50,
    })

    // Side cannons
    const endTime = Date.now() + 6000
    const sideInterval = setInterval(() => {
      if (Date.now() > endTime) {
        clearInterval(sideInterval)
        return
      }
      confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors })
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors })
    }, 50)

    // Delayed side bursts
    const t1 = setTimeout(() => {
      confetti({ particleCount: 100, angle: 60, spread: 80, origin: { x: 0, y: 0.5 }, colors })
      confetti({ particleCount: 100, angle: 120, spread: 80, origin: { x: 1, y: 0.5 }, colors })
    }, 800)

    // Content reveals
    const t2 = setTimeout(() => setShowContent(true), 200)
    const t3 = setTimeout(() => setShowMessage(true), 1000)

    // Cycle messages
    const msgInterval = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % messages.length)
    }, 3500)

    return () => {
      clearInterval(sideInterval)
      clearInterval(msgInterval)
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  const floatingHearts = [...Array(25)].map((_, i) => ({
    id: i,
    emoji: ['❤️', '💕', '💗', '💖', '💝', '🌹', '✨'][i % 7],
    left: Math.random() * 100,
    size: 15 + Math.random() * 25,
    duration: 5 + Math.random() * 7,
    delay: Math.random() * 4,
  }))

  return (
    <div className="celebration-container">
      {/* Pulsing glow */}
      <div className="celebration-bg" />

      {/* Floating hearts */}
      {floatingHearts.map(heart => (
        <span 
          key={heart.id} 
          className="floating-heart-bg"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          {heart.emoji}
        </span>
      ))}

      {/* Happy cats circle */}
      <div className="happy-cats-circle">
        {happyCats.map((cat) => (
          <div
            key={cat.id}
            className="happy-cat-wrapper"
            style={{
              '--angle': `${cat.angle}deg`,
              '--delay': `${cat.delay}s`,
              '--size': `${cat.size}px`,
            }}
          >
            <img
              src={cat.image}
              alt="Happy cat"
              className="happy-cat"
              style={{
                transform: `scaleX(${cat.flipX ? -1 : 1})`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div 
        className="celebration-content"
        style={{
          opacity: showContent ? 1 : 0,
          transform: showContent ? 'scale(1)' : 'scale(0.5)',
        }}
      >
        <span className="big-heart">💖</span>

        <h1 className="she-said">Gujiya Said</h1>

        <div className="yes-text">YES!</div>

        <p 
          className="valentines-text"
          style={{
            opacity: showMessage ? 1 : 0,
          }}
        >
          We're going to be Valentines! 🎉
        </p>

        <div 
          className="message-card"
          style={{
            opacity: showMessage ? 1 : 0,
            transform: showMessage ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <p className="message-text">{messages[currentMessage]}</p>
        </div>

        <span className="couple-emoji">👩‍❤️‍👨</span>

        <p className="date-text">
          💕 Valentine's Day {new Date().getFullYear()} 💕
        </p>
      </div>

      <style>{`
        .celebration-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0010 0%, #1a0520 25%, #2d0a3e 50%, #1a0520 75%, #0a0010 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }

        .celebration-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 50% 50%, rgba(255,20,147,0.2) 0%, transparent 60%);
          animation: pulseBg 2s ease-in-out infinite;
        }

        @keyframes pulseBg {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .floating-heart-bg {
          position: absolute;
          bottom: -50px;
          animation: floatUp linear infinite;
          z-index: 1;
          pointer-events: none;
        }

        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        /* Happy cats circle */
        .happy-cats-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 500px;
          height: 500px;
          transform: translate(-50%, -50%);
          animation: rotateCircle 25s linear infinite;
          z-index: 5;
          pointer-events: none;
        }

        @keyframes rotateCircle {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        .happy-cat-wrapper {
          position: absolute;
          top: 50%;
          left: 50%;
          width: var(--size);
          height: var(--size);
          margin-left: calc(var(--size) / -2);
          margin-top: calc(var(--size) / -2);
          transform: rotate(var(--angle)) translateY(-350px);
          animation: catAppear 0.6s ease-out backwards;
          animation-delay: var(--delay);
        }

        @keyframes catAppear {
          0% {
            opacity: 0;
            transform: rotate(var(--angle)) translateY(-120px) scale(0);
          }
          100% {
            opacity: 1;
            transform: rotate(var(--angle)) translateY(-250px) scale(1);
          }
        }

        .happy-cat {
          width: 150%;
          height: 150%;
          object-fit: cover;
          border-radius: 50%;
          border: 3px solid rgba(255, 105, 180, 0.5);
          filter: drop-shadow(0 0 15px rgba(255, 105, 180, 0.6));
          animation: catBounce 2s ease-in-out infinite, counterRotate 25s linear infinite;
        }

        @keyframes catBounce {
          0%, 100% { 
            transform: scale(1); 
            filter: drop-shadow(0 0 15px rgba(255, 105, 180, 0.6));
          }
          50% { 
            transform: scale(1.08); 
            filter: drop-shadow(0 0 25px rgba(255, 105, 180, 0.8));
          }
        }

        @keyframes counterRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        /* Main content */
        .celebration-content {
          position: relative;
          z-index: 10;
          text-align: center;
          transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          max-width: 380px;
          padding: 20px;
          background: radial-gradient(circle, rgba(0,0,0,0.5) 0%, transparent 70%);
          border-radius: 20px;
        }

        .big-heart {
          font-size: clamp(3.5rem, 10vw, 5rem);
          display: block;
          margin-bottom: 10px;
          animation: heartBeat 1s ease-in-out infinite;
        }

        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          15% { transform: scale(1.25); }
          30% { transform: scale(1); }
          45% { transform: scale(1.15); }
        }

        .she-said {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(2rem, 7vw, 3.5rem);
          background: linear-gradient(135deg, #ff69b4, #ff1493, #ffd700, #ff69b4);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s ease-in-out infinite;
          margin-bottom: 5px;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .yes-text {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(2.5rem, 9vw, 4.5rem);
          font-weight: 700;
          color: #fff;
          text-shadow: 0 0 40px rgba(255,20,147,0.9), 0 0 80px rgba(255,20,147,0.5);
          margin-bottom: 15px;
        }

        .valentines-text {
          font-family: 'Dancing Script', cursive;
          font-size: clamp(1.1rem, 3.5vw, 1.6rem);
          color: #ffb6c1;
          margin-bottom: 15px;
          transition: opacity 0.8s ease;
        }

        .message-card {
          background: rgba(255,105,180,0.15);
          border: 1px solid rgba(255,105,180,0.3);
          border-radius: 16px;
          padding: 18px 25px;
          margin: 0 auto 15px;
          transition: all 0.8s ease 0.2s;
        }

        .message-text {
          font-family: 'Dancing Script', cursive;
          font-size: clamp(1.1rem, 3vw, 1.3rem);
          color: #fff;
          line-height: 1.4;
        }

        .couple-emoji {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 10px;
        }

        .date-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem;
          color: rgba(255,182,193,0.5);
          letter-spacing: 2px;
        }

        /* Responsive */
        @media (max-width: 600px) {
          .happy-cats-circle {
            width: 340px;
            height: 340px;
          }

          .happy-cat-wrapper {
            transform: rotate(var(--angle)) translateY(-170px);
          }

          @keyframes catAppear {
            0% {
              opacity: 0;
              transform: rotate(var(--angle)) translateY(-80px) scale(0);
            }
            100% {
              opacity: 1;
              transform: rotate(var(--angle)) translateY(-170px) scale(1);
            }
          }

          .celebration-content {
            max-width: 260px;
            padding: 15px;
          }

          .message-card {
            padding: 14px 18px;
          }

          .message-text {
            font-size: 1rem;
          }
        }

        @media (max-width: 400px) {
          .happy-cats-circle {
            width: 280px;
            height: 280px;
          }

          .happy-cat-wrapper {
            transform: rotate(var(--angle)) translateY(-240px);
          }

          @keyframes catAppear {
            0% {
              opacity: 0;
              transform: rotate(var(--angle)) translateY(-120px) scale(0);
            }
            100% {
              opacity: 1;
              transform: rotate(var(--angle)) translateY(-250px) scale(1);
            }
          }
        }
      `}</style>
    </div>
  )
}

export default Celebration