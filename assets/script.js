// Global variables
let musicPlaying = false
let flowerInterval = null
let particleInterval = null
let activeFlowers = []
const AOS = window.AOS // Declare the AOS variable

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS animations
  AOS.init({
    duration: 800,
    easing: "ease-out",
    once: true,
  })

  // Start background particles
  createBackgroundParticles()

  // Setup music event listeners
  setupMusicControls()

  // Add smooth transitions
  setupPageTransitions()
})

// Page Navigation Functions
function showRomanticPage() {
  const homePage = document.getElementById("homePage")
  const romanticPage = document.getElementById("romanticPage")
  const music = document.getElementById("backgroundMusic")

  // Animate page transition
  homePage.classList.remove("active")

  setTimeout(() => {
    romanticPage.classList.add("active")

    // Start romantic page animations
    startRomanticAnimations()

    // Try to play music
    playBackgroundMusic()

    // Animate poem verses
    animatePoem()
  }, 400)
}

function showHomePage() {
  const homePage = document.getElementById("homePage")
  const romanticPage = document.getElementById("romanticPage")
  const music = document.getElementById("backgroundMusic")

  // Stop romantic page animations
  stopRomanticAnimations()

  // Stop music
  music.pause()
  music.currentTime = 0
  musicPlaying = false
  updateMusicButton()

  // Animate page transition
  romanticPage.classList.remove("active")

  setTimeout(() => {
    homePage.classList.add("active")
  }, 400)
}

// Music Control Functions
function setupMusicControls() {
  const music = document.getElementById("backgroundMusic")

  music.addEventListener("ended", () => {
    musicPlaying = false
    updateMusicButton()
  })

  music.addEventListener("pause", () => {
    musicPlaying = false
    updateMusicButton()
  })

  music.addEventListener("play", () => {
    musicPlaying = true
    updateMusicButton()
  })
}

function toggleMusic() {
  const music = document.getElementById("backgroundMusic")

  if (musicPlaying) {
    music.pause()
  } else {
    playBackgroundMusic()
  }
}

function playBackgroundMusic() {
  const music = document.getElementById("backgroundMusic")

  music
    .play()
    .then(() => {
      musicPlaying = true
      updateMusicButton()
    })
    .catch((error) => {
      console.log("No se pudo reproducir la música automáticamente:", error)
      musicPlaying = false
      updateMusicButton()
    })
}

function updateMusicButton() {
  const musicBtn = document.getElementById("musicBtn")
  const musicIcon = document.getElementById("musicIcon")

  if (musicBtn && musicIcon) {
    if (musicPlaying) {
      musicIcon.className = "fas fa-pause"
      musicBtn.classList.add("playing")
    } else {
      musicIcon.className = "fas fa-music"
      musicBtn.classList.remove("playing")
    }
  }
}

// Animation Functions
function startRomanticAnimations() {
  startFallingFlowers()
}

function stopRomanticAnimations() {
  stopFallingFlowers()
}

function startFallingFlowers() {
  const container = document.getElementById("fallingFlowers")
  const flowers = ["🌻", "🌼", "💛", "💐", "🏵️", "🌸", "🌹"]

  if (flowerInterval) {
    clearInterval(flowerInterval)
  }

  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      createFallingFlower(container, flowers)
    }, i * 800)
  }

  flowerInterval = setInterval(() => {
    createFallingFlower(container, flowers)
  }, 2500)
}

function createFallingFlower(container, flowers) {
  const flower = document.createElement("div")
  flower.className = "falling-flower"
  flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)]

  flower.style.left = Math.random() * 90 + "%"
  flower.style.fontSize = Math.random() * 15 + 20 + "px"
  flower.style.animationDuration = Math.random() * 4 + 6 + "s"
  flower.style.animationDelay = "0s"
  flower.style.opacity = Math.random() * 0.4 + 0.6

  container.appendChild(flower)
  activeFlowers.push(flower)

  const animationDuration = Number.parseFloat(flower.style.animationDuration) * 1000

  setTimeout(() => {
    if (flower.parentNode) {
      flower.classList.add("fade-out")
    }
  }, animationDuration - 500)

  setTimeout(() => {
    if (flower.parentNode) {
      flower.parentNode.removeChild(flower)
      activeFlowers = activeFlowers.filter((f) => f !== flower)
    }
  }, animationDuration)
}

function stopFallingFlowers() {
  if (flowerInterval) {
    clearInterval(flowerInterval)
    flowerInterval = null
  }

  activeFlowers.forEach((flower) => {
    if (flower.parentNode) {
      flower.classList.add("fade-out")
      setTimeout(() => {
        if (flower.parentNode) {
          flower.parentNode.removeChild(flower)
        }
      }, 500)
    }
  })

  setTimeout(() => {
    activeFlowers = []
  }, 500)
}

function createBackgroundParticles() {
  const container = document.getElementById("particlesBackground")
  const particles = ["✨", "💫", "⭐", "🌟", "💛"]

  particleInterval = setInterval(() => {
    if (Math.random() < 0.3) {
      createParticle(container, particles)
    }
  }, 3000)
}

function createParticle(container, particles) {
  const particle = document.createElement("div")
  particle.className = "particle"
  particle.innerHTML = particles[Math.floor(Math.random() * particles.length)]

  particle.style.left = Math.random() * 100 + "%"
  particle.style.fontSize = Math.random() * 8 + 15 + "px"
  particle.style.animationDuration = Math.random() * 8 + 12 + "s"
  particle.style.opacity = Math.random() * 0.4 + 0.4

  container.appendChild(particle)

  setTimeout(() => {
    if (particle.parentNode) {
      particle.parentNode.removeChild(particle)
    }
  }, 20000)
}

function animatePoem() {
  const verses = document.querySelectorAll(".verse")

  verses.forEach((verse, index) => {
    setTimeout(
      () => {
        verse.classList.add("animate")
      },
      (index + 1) * 600,
    )
  })
}

function setupPageTransitions() {
  document.body.style.transition = "all 0.3s ease"
}

function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

window.addEventListener(
  "resize",
  debounce(() => {
    if (document.getElementById("romanticPage").classList.contains("active")) {
      stopRomanticAnimations()
      setTimeout(startRomanticAnimations, 100)
    }
  }, 250),
)

window.addEventListener("beforeunload", () => {
  if (flowerInterval) clearInterval(flowerInterval)
  if (particleInterval) clearInterval(particleInterval)
})
