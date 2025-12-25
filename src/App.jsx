import { useState, useEffect, useRef } from 'react'
import './App.css'

// Import images
import cofe1 from './assets/cofe1.png'
import cofe2 from './assets/cofe2.png'
import cofe3 from './assets/cofe3.png'
import cofe4 from './assets/cofe4.jpg'
import cofe5 from './assets/cofe5.jpg'

// Import video
import coffeeVideo from './assets/Firefly Generate a 1 minute story video about telling man drinking a hot coffe in a wooden cafe in a.mp4'

function App() {
  const [scrollY, setScrollY] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const backgroundVideoRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.fade-in')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Handle video autoplay for cross-browser compatibility
  useEffect(() => {
    const playVideo = (videoElement) => {
      if (!videoElement) return
      
      // Set attributes for cross-browser compatibility
      videoElement.muted = true
      videoElement.playsInline = true
      videoElement.setAttribute('playsinline', 'true')
      videoElement.setAttribute('webkit-playsinline', 'true')
      videoElement.setAttribute('x5-playsinline', 'true')
      
      // Try to play immediately
      const attemptPlay = () => {
        videoElement.play()
          .then(() => {
            console.log('Video playing successfully')
          })
          .catch((error) => {
            console.log('Autoplay prevented, will play on interaction:', error)
            // Play on user interaction
            const playOnInteraction = () => {
              videoElement.play().catch(() => {})
              document.removeEventListener('click', playOnInteraction)
              document.removeEventListener('touchstart', playOnInteraction)
              document.removeEventListener('scroll', playOnInteraction)
            }
            document.addEventListener('click', playOnInteraction, { once: true })
            document.addEventListener('touchstart', playOnInteraction, { once: true })
            document.addEventListener('scroll', playOnInteraction, { once: true })
          })
      }
      
      // Try to play when video is ready
      if (videoElement.readyState >= 2) {
        attemptPlay()
      } else {
        videoElement.addEventListener('loadeddata', attemptPlay, { once: true })
        videoElement.addEventListener('canplay', attemptPlay, { once: true })
      }
    }

    // Handle video after a short delay to ensure DOM is ready
    const timer = setTimeout(() => {
      if (backgroundVideoRef.current) {
        playVideo(backgroundVideoRef.current)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[#1a1a1a] overflow-x-hidden">
      <div className="w-96 h-26 flex items-center justify-center">
      </div>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#1a1a1a]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-[#d4af37]">☕</div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <a href="#home" className="text-white hover:text-[#d4af37] transition-colors">Home</a>
            <a href="#about" className="text-white hover:text-[#d4af37] transition-colors">About</a>
            <a href="#shop" className="text-white hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="#contact" className="text-white hover:text-[#d4af37] transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-[#d4af37] transition-colors focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#1a1a1a]/95 backdrop-blur-md border-t border-[#d4af37]/20">
            <div className="px-6 py-4 flex flex-col gap-4">
              <a 
                href="#home" 
                className="text-white hover:text-[#d4af37] transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="#about" 
                className="text-white hover:text-[#d4af37] transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="#shop" 
                className="text-white hover:text-[#d4af37] transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </a>
              <a 
                href="#contact" 
                className="text-white hover:text-[#d4af37] transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - PREMIUM */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] z-30"
      >
        {/* Spotlight effect */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-[#d4af37]/20 via-transparent to-transparent blur-3xl"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-8 leading-tight break-words">
                PREMIUM
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                When the aroma and taste of natural quality coffee that is made with care, these beans become a significant source of energy for your body. Indulge in the perfect blend of richness and smoothness. This represents the culmination of natural coffee, made to energize your senses and to help you get through your day. Our coffee selections are as unique as special, bringing beverages to a whole new level.
              </p>
              <button className="px-8 py-4 bg-[#2a2a2a] text-white rounded-lg text-lg font-semibold hover:bg-[#3a3a3a] transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                I WANT SEE THE PRODUCT <span className="text-[#d4af37]">→</span>
              </button>
            </div>
            
            {/* Featured Coffee Can - cofe4.jpg */}
            <div className="relative h-[700px] flex items-center justify-center fade-in">
              <div className="relative w-full h-full flex items-center justify-center" style={{ maxWidth: '440px' }}>
                <img 
                  src={cofe4} 
                  alt="Premium Coffee" 
                  className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(212,175,55,0.6)]"
                  style={{ maxHeight: '100%', maxWidth: '100%' }}
                />
              </div>
              
              {/* Floating coffee beans */}
              <div className="absolute top-20 left-10 w-8 h-8 animate-float">
                <div className="w-full h-full bg-[#8B4513] rounded-full opacity-60"></div>
              </div>
              <div className="absolute bottom-32 right-20 w-6 h-6 animate-float-delayed">
                <div className="w-full h-full bg-[#8B4513] rounded-full opacity-60"></div>
              </div>
              <div className="absolute top-40 right-10 w-10 h-10 animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-full h-full bg-[#8B4513] rounded-full opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COFFEE Section with Fixed Video Background */}
      <section 
        id="coffee" 
        className="relative min-h-screen flex items-center justify-center bg-[#1a1a1a] overflow-hidden"
        style={{ minHeight: '100vh' }}
      >
        {/* Fixed Video Background - Responsive width */}
        <div 
          className="fixed inset-0 flex items-center justify-center z-0 pointer-events-none" 
          style={{ 
            width: '100vw', 
            height: '100vh',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0
          }}
        >
          <video
            ref={backgroundVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            className="w-full h-full md:w-[80%] md:h-full"
            style={{ 
              objectFit: 'cover',
              display: 'block',
              position: 'relative',
              zIndex: 0,
              pointerEvents: 'none',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none'
            }}
            onContextMenu={(e) => {
              e.preventDefault()
              return false
            }}
            onDragStart={(e) => {
              e.preventDefault()
              return false
            }}
            onLoadedData={(e) => {
              e.target.play().catch(() => {})
            }}
            onCanPlay={(e) => {
              e.target.play().catch(() => {})
            }}
          >
            <source src={coffeeVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        
        {/* Content that scrolls over the video */}
        <div className="relative z-10 text-center px-6 fade-in" style={{ zIndex: 10 }}>
          <h2 className="text-8xl md:text-9xl font-bold text-white mb-6">
            COFFEE
          </h2>
          <p className="text-3xl md:text-4xl text-white/80">
            YOUR BODY ENERGIZED
          </p>
        </div>
        
        {/* Background coffee cans */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 z-[1]">
          <div
            className="w-48 h-64 transform flex items-center justify-center"
            style={{
              transform: `perspective(1000px) rotateY(${scrollY * 0.1}deg) rotateX(${scrollY * 0.05}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <img src={cofe3} alt="Coffee" className="w-full h-full object-contain" style={{ maxHeight: '100%', maxWidth: '100%' }} />
          </div>
        </div>
      </section>

      {/* THE ARTISTRY Section - Split Background */}
      <section id="about" className="relative min-h-screen overflow-hidden z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        
          {/* Right side - Light */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-12 fade-in">
            <div className="max-w-lg">
              <h2 className="text-6xl md:text-7xl font-bold text-[#1a1a1a] mb-8">
                THE ARTISTRY
              </h2>
              <p className="text-lg text-[#2a2a2a] leading-relaxed">
                Of Our Famous Coffee Composition. Our coffee is a masterpiece of flavor, crafted with precision and passion. Each bean is carefully selected and roasted to perfection, ensuring a rich and aromatic experience with every sip. We blend tradition with innovation to create a coffee that is not just a drink, but an art form. Discover the unique notes and exquisite balance that define our signature blend, a true testament to the artistry of coffee making.
              </p>
            </div>
          </div>
            {/* Left side - Dark */}
            <div className="bg-[#1a1a1a] flex items-center justify-center p-12 fade-in">
            <div className="w-full max-w-md h-[600px] flex items-center justify-center">
              <img 
                src={cofe5} 
                alt="Coffee Can" 
                className="w-full  h-full object-contain drop-shadow-2xl " 
                style={{ 
                  maxHeight: '100%', 
                  maxWidth: '100%',
                  // borderColor: 'rgb(0, 0, 0)',
                  borderImage: 'none',
                  borderWidth: '0px',
                  // backgroundColor: 'rgba(255, 255, 255, 1)',
                  borderRadius: '90px'
                }} 
              />
            </div>
          </div>
          
        </div>
      </section>

      {/* OUR BEST PRODUCT Section */}
      <section id="shop" className="relative py-20 px-6 bg-[#1a1a1a] z-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold text-center text-white mb-20 fade-in">
            OUR BEST PRODUCT
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 fade-in">
            {[
              { img: cofe1, name: 'Coffee Premium', size: '330 ml', price: '$12.00' },
              { img: cofe2, name: 'DETERS', size: '330 ml', price: '$10.00' },
              { img: cofe3, name: 'Royal Coffee', size: '330 ml', price: '$15.00' },
            ].map((product, index) => (
              <div
                key={index}
                className="group text-center"
              >
                <div className="mb-6 h-96 flex items-center justify-center">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                    style={{ maxHeight: '384px', maxWidth: '100%' }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-white/70 mb-2">({product.size})</p>
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#d4af37] text-xl">★</span>
                  ))}
                </div>
                <p className="text-2xl font-bold text-[#d4af37]">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT ARE YOU WAITING FOR? Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-[#2a1a0a] to-[#1a1a1a] overflow-hidden py-20 z-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8B4513]/10 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="fade-in text-center lg:text-left">
              <h2 className="text-6xl md:text-7xl font-bold text-white mb-8 leading-tight">
                WHAT ARE YOU{' '}
                <span className="text-[#d4af37] relative inline-block">
                  WAITING
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#d4af37] to-transparent animate-pulse"></span>
                </span>
                {' '}FOR?
              </h2>
              <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed">
                Experience the perfect blend of premium quality and rich flavor. Every sip is a journey into the world of exceptional coffee craftsmanship.
              </p>
              <button className="px-10 py-5 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white rounded-lg text-xl font-semibold hover:from-[#b8941f] hover:to-[#d4af37] transform hover:scale-110 transition-all duration-300 flex items-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:shadow-[0_0_50px_rgba(212,175,55,0.8)] mx-auto lg:mx-0">
                EXPLORE NOW <span className="text-2xl animate-bounce">→</span>
              </button>
            </div>

            {/* Image with animations */}
            <div className="relative fade-in flex items-center justify-center">
              <div className="relative w-full max-w-md h-[600px] flex items-center justify-center">
                {/* Floating coffee beans decoration */}
                <div className="absolute -top-10 -left-10 w-12 h-12 animate-float opacity-60">
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-8 h-8 animate-float-delayed opacity-60">
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>
                <div className="absolute top-1/4 -right-5 w-10 h-10 animate-float opacity-50" style={{ animationDelay: '1.5s' }}>
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>

                {/* Main coffee image with yellow circle border */}
                <div 
                  className="relative w-full h-full flex items-center justify-center group"
                >
                  {/* Yellow circle background */}
                  <div className="absolute inset-0 rounded-full bg-[#d4af37] p-1 flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                      <img 
                        src={cofe4} 
                        alt="Premium Coffee" 
                        className="w-full h-full object-contain rounded-full drop-shadow-[0_0_60px_rgba(212,175,55,0.6)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_80px_rgba(212,175,55,0.9)]"
                        style={{ 
                          maxHeight: '100%', 
                          maxWidth: '100%'
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
                </div>

                {/* Rotating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-[#d4af37] rounded-full opacity-40"
                      style={{
                        top: `${20 + i * 15}%`,
                        left: `${10 + i * 12}%`,
                        animation: `float ${4 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.5}s`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 fade-in">
          <div className="w-6 h-10 border-2 border-[#d4af37]/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#d4af37] rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* DO YOU NEED MORE SATISFYING DAY LIFE? Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-[#2a1a0a] to-[#1a1a1a] overflow-hidden py-20 z-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-20 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-[#8B4513]/10 rounded-full blur-3xl animate-float-delayed"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <div className="relative fade-in flex items-center justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-md h-[500px] flex items-center justify-center">
                {/* Floating coffee beans decoration */}
                <div className="absolute -top-8 -left-8 w-10 h-10 animate-float opacity-60">
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-8 h-8 animate-float-delayed opacity-60">
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>

                {/* Main coffee image with yellow circle */}
                <div className="relative w-full h-full flex items-center justify-center group">
                  <div className="absolute inset-0 rounded-full bg-[#d4af37] p-1 flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                      <img 
                        src={cofe1} 
                        alt="Coffee" 
                        className="w-full h-full object-contain rounded-full drop-shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_70px_rgba(212,175,55,0.8)]"
                        style={{ maxHeight: '100%', maxWidth: '100%' }}
                      />
                    </div>
                  </div>
                  
                  {/* Glowing particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-[#d4af37] rounded-full opacity-40"
                        style={{
                          top: `${25 + i * 20}%`,
                          left: `${15 + i * 15}%`,
                          animation: `float ${3 + i}s ease-in-out infinite`,
                          animationDelay: `${i * 0.3}s`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="fade-in text-center lg:text-left order-1 lg:order-2">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                DO YOU NEED MORE{' '}
                <span className="text-[#d4af37] relative inline-block">
                  SATISFYING
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                </span>
                {' '}DAY LIFE?
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
                Start your day with the perfect cup of premium coffee. Our carefully crafted blend delivers rich flavor and energizing aroma that transforms your daily routine into a moment of pure satisfaction.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white rounded-lg text-lg font-semibold hover:from-[#b8941f] hover:to-[#d4af37] transform hover:scale-105 transition-all duration-300 flex items-center gap-3 shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] mx-auto lg:mx-0">
                DISCOVER MORE <span className="text-xl">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHEN LONELY OR AT PARTY? Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-[#1a0a0a] to-[#2a1a0a] overflow-hidden py-20 z-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/8 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8B4513]/8 rounded-full blur-3xl animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="fade-in text-center lg:text-left">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                WHEN{' '}
                <span className="text-[#d4af37] relative inline-block">
                  LONELY
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                </span>
                {' '}OR AT{' '}
                <span className="text-[#d4af37] relative inline-block">
                  PARTY?
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                </span>
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
                Whether you're enjoying a quiet moment alone or celebrating with friends, our premium coffee is the perfect companion. Share the experience or savor it solo - every cup is a celebration of quality.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white rounded-lg text-lg font-semibold hover:from-[#b8941f] hover:to-[#d4af37] transform hover:scale-105 transition-all duration-300 flex items-center gap-3 shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] mx-auto lg:mx-0">
                SHOP NOW <span className="text-xl">→</span>
              </button>
            </div>

            {/* Image Section */}
            <div className="relative fade-in flex items-center justify-center">
              <div className="relative w-full max-w-md h-[500px] flex items-center justify-center">
                {/* Floating coffee beans decoration */}
                <div className="absolute -top-10 -right-10 w-12 h-12 animate-float opacity-60">
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>
                <div className="absolute -bottom-10 -left-10 w-10 h-10 animate-float-delayed opacity-60">
                  <div className="w-full h-full bg-[#8B4513] rounded-full blur-sm"></div>
                </div>

                {/* Main coffee image with yellow circle */}
                <div className="relative w-full h-full flex items-center justify-center group">
                  <div className="absolute inset-0 rounded-full bg-[#d4af37] p-1 flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                      <img 
                        src={cofe2} 
                        alt="Coffee" 
                        className="w-full h-full object-contain rounded-full drop-shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_70px_rgba(212,175,55,0.8)]"
                        style={{ maxHeight: '100%', maxWidth: '100%' }}
                      />
                    </div>
                  </div>
                  
                  {/* Glowing particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-[#d4af37] rounded-full opacity-40"
                        style={{
                          top: `${20 + i * 22}%`,
                          right: `${10 + i * 18}%`,
                          animation: `float ${4 + i}s ease-in-out infinite`,
                          animationDelay: `${i * 0.4}s`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JUST BUY OUR BEST PREMIUM COFFEE Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-[#2a1a0a] to-[#1a1a1a] overflow-hidden py-20 z-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B4513]/10 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-bold text-white text-center mb-16 px-6 fade-in">
            JUST BUY OUR{' '}
            <span className="text-[#d4af37] relative inline-block">
              BEST PREMIUM
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
            </span>
            {' '}COFFEE
          </h2>

          {/* Coffee Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in">
            {/* Product 1 */}
            <div className="group relative">
              <div className="relative w-full h-[400px] flex items-center justify-center">
                {/* Yellow circle border */}
                <div className="absolute inset-0 rounded-full bg-[#d4af37] p-1 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                    <img 
                      src={cofe1} 
                      alt="Premium Coffee" 
                      className="w-full h-full object-contain rounded-full drop-shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_60px_rgba(212,175,55,0.7)]"
                      style={{ maxHeight: '100%', maxWidth: '100%' }}
                    />
                  </div>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 bg-[#d4af37] rounded-full opacity-30"
                      style={{
                        top: `${30 + i * 25}%`,
                        left: `${20 + i * 20}%`,
                        animation: `float ${3 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Premium Blend</h3>
                <p className="text-[#d4af37] text-xl font-semibold">$12.99</p>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group relative">
              <div className="relative w-full h-[400px] flex items-center justify-center">
                {/* Yellow circle border */}
                <div className="absolute inset-0 rounded-full bg-[#d4af37] p-1 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                    <img 
                      src={cofe3} 
                      alt="Royal Coffee" 
                      className="w-full h-full object-contain rounded-full drop-shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_60px_rgba(212,175,55,0.7)]"
                      style={{ maxHeight: '100%', maxWidth: '100%' }}
                    />
                  </div>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 bg-[#d4af37] rounded-full opacity-30"
                      style={{
                        top: `${30 + i * 25}%`,
                        left: `${20 + i * 20}%`,
                        animation: `float ${3 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Royal Coffee</h3>
                <p className="text-[#d4af37] text-xl font-semibold">$15.99</p>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group relative md:col-span-2 lg:col-span-1">
              <div className="relative w-full h-[400px] flex items-center justify-center">
                {/* Yellow circle border */}
                <div className="absolute inset-0 rounded-full bg-[#d4af37] p-1 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                    <img 
                      src={cofe5} 
                      alt="Artisan Coffee" 
                      className="w-full h-full object-contain rounded-full drop-shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_60px_rgba(212,175,55,0.7)]"
                      style={{ maxHeight: '100%', maxWidth: '100%' }}
                    />
                  </div>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 bg-[#d4af37] rounded-full opacity-30"
                      style={{
                        top: `${30 + i * 25}%`,
                        left: `${20 + i * 20}%`,
                        animation: `float ${3 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Artisan Blend</h3>
                <p className="text-[#d4af37] text-xl font-semibold">$18.99</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12 fade-in">
            <button className="px-12 py-5 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white rounded-lg text-xl font-semibold hover:from-[#b8941f] hover:to-[#d4af37] transform hover:scale-110 transition-all duration-300 flex items-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:shadow-[0_0_50px_rgba(212,175,55,0.8)] mx-auto">
              VIEW ALL PRODUCTS <span className="text-2xl animate-bounce">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section - YOU EXACTLY WANT THIS */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#3a2a1a] via-[#2a1a0a] to-[#1a1a1a] overflow-hidden z-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-0 top-0 w-96 h-96 bg-[#8B4513]/30 blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center fade-in">
            {/* Coffee can on pedestal */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-32 h-8 bg-[#1a1a1a] rounded-lg mb-4 mx-auto"></div>
                <div className="w-48 h-64 flex items-center justify-center">
                  <img src={cofe1} alt="Premium Coffee" className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(212,175,55,0.6)]" style={{ maxHeight: '100%', maxWidth: '100%' }} />
                </div>
              </div>
            </div>
            
            {/* Text and CTA */}
            <div>
              <h2 className="text-6xl md:text-7xl font-bold text-white mb-12">
                YOU EXACTLY WANT THIS
              </h2>
              <button className="px-10 py-5 bg-[#2a2a2a] text-white rounded-lg text-xl font-semibold hover:bg-[#3a3a3a] transform hover:scale-105 transition-all duration-300 flex items-center gap-3 shadow-2xl">
                BUY IT RIGHT NOW <span className="text-[#d4af37] text-2xl">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative bg-[#0a0a0a] text-white py-12 px-6 z-20">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4 text-[#d4af37]">☕ good Coffee</h3>
          <p className="text-white/70 mb-6">Crafted with passion, served with excellence</p>
          <p className="text-white/50 mt-8 text-sm">© 2024 good Coffee. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
