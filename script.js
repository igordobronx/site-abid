// Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const mainNav = document.getElementById("mainNav")
const navLinks = document.querySelectorAll(".nav-link")

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("active")
})

// Fechar menu ao clicar em um link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("active")
  })
})

// Header Scroll Effect
const header = document.getElementById("header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Countdown Timer
function initCountdown() {
  // Data do evento: 31 de dezembro de 2024
  const eventDate = new Date("2024-12-31T00:00:00").getTime()

  const daysElement = document.getElementById("days")
  const hoursElement = document.getElementById("hours")
  const minutesElement = document.getElementById("minutes")
  const secondsElement = document.getElementById("seconds")

  function updateCountdown() {
    const now = new Date().getTime()
    const distance = eventDate - now

    if (distance < 0) {
      daysElement.textContent = "00"
      hoursElement.textContent = "00"
      minutesElement.textContent = "00"
      secondsElement.textContent = "00"
      return
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24))
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((distance % (1000 * 60)) / 1000)

    daysElement.textContent = String(days).padStart(2, "0")
    hoursElement.textContent = String(hours).padStart(2, "0")
    minutesElement.textContent = String(minutes).padStart(2, "0")
    secondsElement.textContent = String(seconds).padStart(2, "0")
  }

  updateCountdown()
  setInterval(updateCountdown, 1000)
}

initCountdown()

// Gallery Filter
const filterButtons = document.querySelectorAll(".filter-btn")
const galleryItems = document.querySelectorAll(".gallery-item")

if (filterButtons && filterButtons.length > 0) {
  filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    // Add active class to clicked button
    button.classList.add("active")

    const filter = button.getAttribute("data-filter")

    galleryItems.forEach((item) => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.classList.remove("hidden")
        item.style.animation = "fadeIn 0.5s ease"
      } else {
        item.classList.add("hidden")
      }
    })
    })
  })
}

// Gallery Load More
const loadMoreBtn = document.querySelector(".gallery-load-more")
let currentGalleryPage = 1

if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    // Simula carregamento de mais imagens
    currentGalleryPage++

    // Aqui você pode adicionar lógica para carregar mais imagens via AJAX
    alert(`Carregando página ${currentGalleryPage} da galeria...`)

    // Opcional: esconder botão após 3 páginas
    if (currentGalleryPage >= 3) {
      loadMoreBtn.style.display = "none"
    }
  })
}

// News Pagination
const paginationBtns = document.querySelectorAll(".pagination-btn")

paginationBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "→" || btn.textContent === "←") {
      // Lógica para próxima/anterior página
      return
    }

    paginationBtns.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")

    // Aqui você pode adicionar lógica para carregar notícias de outra página
    window.scrollTo({
      top: document.getElementById("noticias").offsetTop - 100,
      behavior: "smooth",
    })
  })
})

// Smooth Scroll com destaque ao destino
// Usamos IntersectionObserver para aplicar um efeito visual quando a seção alvo estiver visível.
const anchorObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('anchor-highlight')
      setTimeout(() => {
        entry.target.classList.remove('anchor-highlight')
      }, 900)
      obs.unobserve(entry.target)
    }
  })
}, { threshold: 0.6 })

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (!href || href === "#") return

    const target = document.querySelector(href)
    if (!target) return

    e.preventDefault()

    // calcula offset considerando header fixo
    const headerEl = document.getElementById('header')
    const headerOffset = headerEl ? headerEl.offsetHeight : 80
    const elementPosition = target.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset

    // rolagem suave nativa
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })

    // observar o target para aplicar destaque quando ficar visível
    anchorObserver.observe(target)

    // fechar menu móvel se estiver aberto
    if (mainNav && mainNav.classList.contains('active')) mainNav.classList.remove('active')
  })
})

// Form Submission (somente se o formulário existir)
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Aqui você pode adicionar a lógica para enviar o formulário
    // Por exemplo, usando Fetch API para enviar para um servidor

    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
    contactForm.reset()
  })
}

// Animations on Scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observar elementos para animação
document.querySelectorAll(".project-card, .course-card, .stat-card, .gallery-item").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Add fadeIn animation
const style = document.createElement("style")
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`
document.head.appendChild(style)

function initHeroCarousel() {
  const slides = document.querySelectorAll(".hero-slide")
  let indicators = document.querySelectorAll(".indicator")
  let currentSlide = 0
  const slideInterval = 5000 // 5 segundos

  // Se não houver slides, não inicializa
  if (!slides || slides.length === 0) return

  // Se a quantidade de indicadores não bater com os slides, (re)cria os indicadores
  if (!indicators || indicators.length !== slides.length) {
    const heroSection = document.querySelector('.hero')
    let indicatorsContainer = heroSection.querySelector('.hero-indicators')
    if (!indicatorsContainer) {
      indicatorsContainer = document.createElement('div')
      indicatorsContainer.className = 'hero-indicators'
      heroSection.appendChild(indicatorsContainer)
    } else {
      indicatorsContainer.innerHTML = ''
    }

    slides.forEach((_, i) => {
      const btn = document.createElement('button')
      btn.className = i === 0 ? 'indicator active' : 'indicator'
      btn.setAttribute('data-slide', String(i))
      indicatorsContainer.appendChild(btn)
    })

    indicators = document.querySelectorAll('.indicator')
  }

  function showSlide(index) {
    if (index < 0 || index >= slides.length) return
    slides.forEach((slide) => slide.classList.remove("active"))
    indicators.forEach((indicator) => indicator.classList.remove("active"))

    slides[index].classList.add("active")
    if (indicators[index]) indicators[index].classList.add("active")
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length
    showSlide(currentSlide)
  }

  // Auto-play do carrossel
  let autoplay = setInterval(nextSlide, slideInterval)

  // Click nos indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      currentSlide = index
      showSlide(currentSlide)

      // Resetar autoplay
      clearInterval(autoplay)
      autoplay = setInterval(nextSlide, slideInterval)
    })
  })

  // Pausar autoplay quando o mouse estiver sobre o hero
  const heroSection = document.querySelector(".hero")
  if (heroSection) {
    heroSection.addEventListener("mouseenter", () => {
      clearInterval(autoplay)
    })

    heroSection.addEventListener("mouseleave", () => {
      autoplay = setInterval(nextSlide, slideInterval)
    })
  }
}

// Inicializar carrossel
initHeroCarousel()
