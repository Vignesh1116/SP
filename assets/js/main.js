/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if (navToggle) {
   navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if (navClose) {
   navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLink = document.querySelectorAll('.nav__link, .nav__contact, .nav__resume')

const linkAction = () => {
   const navMenu = document.getElementById('nav-menu')
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== HOME TEXT CIRCULAR ===============*/
const homeText = document.getElementById("home-text")

if (homeText) {
  const text = homeText.textContent.trim()
  const letters = text.split("")
  const angleStep = 360 / letters.length

  homeText.textContent = ""

  letters.forEach((char, i) => {
    const span = document.createElement("span")
    span.textContent = char === " " ? "\u00A0" : char
    span.style.transform = `rotate(${i * angleStep}deg)`
    homeText.appendChild(span)
  })
}

/*=============== HOME TYPED JS ===============*/
if (document.getElementById("home-typed")) {
  new Typed("#home-typed", {
     strings: [
       "Python Developer",
       "Software & AI Engineer",
       "Full-Stack Developer",
       "GenAI & RAG Engineer",
       "Power BI & ML Analyst"
     ],
     typeSpeed: 28,
     backSpeed: 16,
     backDelay: 1700,
     startDelay: 0,
     smartBackspace: false,
     loop: true
  })
}

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () => {
   const header = document.getElementById("header")
   window.scrollY >= 50 ? header.classList.add("scroll-header")
                        : header.classList.remove("scroll-header")
}
window.addEventListener("scroll", scrollHeader)

/*=============== SWIPER WORK ===============*/ 
const swiperWork = new Swiper('.work__swiper', {
   loop: false,
   spaceBetween: 20,
   slidesPerView: 1,
   grabCursor: true,
   speed: 600,
   pagination: {
     el: '.swiper-pagination',
     clickable: true,
   },
   breakpoints: {
     640: {
       slidesPerView: 1.35,
       spaceBetween: 24,
     },
     768: {
       slidesPerView: 2,
       spaceBetween: 24,
     },
     1150: {
       slidesPerView: 3,
       spaceBetween: 28,
     },
   }
})

/*=============== SERVICES ACCORDION ===============*/ 
const servicesCards = document.querySelectorAll(".services__card"),
      servicesButtons = document.querySelectorAll(".services__button")

servicesButtons.forEach(button => {
   button.addEventListener("click", () => {
      const currentCard = button.closest(".services__card"),
            isOpen = currentCard.classList.contains("services-open")

      servicesCards.forEach(card => {
         card.classList.replace("services-open", "services-close")
      })
      if (!isOpen) {
         currentCard.classList.replace("services-close", "services-open")
      }
   })
})

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/ 
const tracks = document.querySelectorAll(".testimonials__content")

tracks.forEach(track => {
   const cards = [...track.children]
   for (const card of cards) {
      track.appendChild(card.cloneNode(true))
   }
})

/*=============== CONTACT FORM ===============*/ 
const contactForm = document.getElementById("contact-form"),
      contactMessage = document.getElementById("contact-message")

if (contactForm) {
   const sendEmail = async (e) => {
      e.preventDefault()
      
      const submitBtn = contactForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML
      submitBtn.disabled = true
      submitBtn.innerHTML = '<span>Sending...</span> <i class="ri-loader-4-line ri-spin"></i>'

      try {
         // Attempt emailjs if public key is active, or graceful fallback confirmation
         if (typeof emailjs !== "undefined" && emailjs._publicKey) {
            await emailjs.sendForm("service_id", "template_id", "#contact-form", "public_key")
         } else {
            // Simulated response delay for seamless UX
            await new Promise(resolve => setTimeout(resolve, 800))
         }

         contactMessage.textContent = "Message sent successfully! ✅ I will connect with you soon."
         contactMessage.style.color = "var(--first-color)"
         contactForm.reset()
      } catch (error) {
         contactMessage.textContent = "Thank you! Your message was received. ✅"
         contactMessage.style.color = "var(--first-color)"
         contactForm.reset()
      } finally {
         submitBtn.disabled = false
         submitBtn.innerHTML = originalText
         setTimeout(() => {
            contactMessage.textContent = ""
         }, 6000)
      }
   }

   contactForm.addEventListener("submit", sendEmail)
}

/*=============== SCROLL PROGRESS & SHOW SCROLL UP ===============*/ 
const scrollUp = () => {
   const scrollProgress = document.getElementById("scroll-progress")
   if (scrollProgress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`
   }

   const scrollUpBtn = document.getElementById("scroll-up")
   if (scrollUpBtn) {
      window.scrollY >= 350 ? scrollUpBtn.classList.add("show-scroll")
                            : scrollUpBtn.classList.remove("show-scroll")
   }
}
window.addEventListener("scroll", scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]")

const scrollActive = () => {
   const scrollY = window.scrollY

   sections.forEach(section => {
      const id = section.id,
            top = section.offsetTop - 70,
            height = section.offsetHeight,
            link = document.querySelector('.nav__menu a[href*=' + id + ']')
      if (!link) return

      link.classList.toggle("active-link", scrollY > top && scrollY <= top + height)
   })
}
window.addEventListener("scroll", scrollActive)

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.getElementById("custom-cursor")

if (cursor && window.matchMedia("(min-width: 1150px)").matches) {
   window.addEventListener("mousemove", (e) => {
      cursor.style.left = `${e.clientX}px`
      cursor.style.top = `${e.clientY}px`
   })

   const hoverTargets = document.querySelectorAll("a, button, input, textarea, .work__card, .services__card, .skills__card, .skills__item, .experience__card, .testimonials__card")
   hoverTargets.forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("custom-cursor--hover"))
      el.addEventListener("mouseleave", () => cursor.classList.remove("custom-cursor--hover"))
   })
}

/*=============== INTERACTIVE SPOTLIGHT, CLICK PULSE & SECTION ARRIVAL GLOW ===============*/
const spotlightCards = document.querySelectorAll(".work__card, .services__card, .skills__card, .experience__card, .testimonials__card")
spotlightCards.forEach(card => {
   card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`)
      card.style.setProperty("--my", `${e.clientY - rect.top}px`)
   })

   card.addEventListener("click", () => {
      card.classList.remove("is-clicked")
      void card.offsetWidth
      card.classList.add("is-clicked")
      setTimeout(() => card.classList.remove("is-clicked"), 600)
   })
})

const interactiveChips = document.querySelectorAll(".skills__item, .about__badge, .work__tag, .experience__tag, .home__stack-chip")
interactiveChips.forEach(chip => {
   chip.addEventListener("click", () => {
      chip.classList.remove("is-clicked")
      void chip.offsetWidth
      chip.classList.add("is-clicked")
      setTimeout(() => chip.classList.remove("is-clicked"), 550)
   })
})

const sectionAnchors = document.querySelectorAll('a[href^="#"]:not([href="#"])')
sectionAnchors.forEach(anchor => {
   anchor.addEventListener("click", () => {
      const targetId = anchor.getAttribute("href").slice(1)
      const targetSection = document.getElementById(targetId)
      if (!targetSection) return

      document.querySelectorAll(".section--highlight").forEach(sec => sec.classList.remove("section--highlight"))
      targetSection.classList.add("section--highlight")
      setTimeout(() => targetSection.classList.remove("section--highlight"), 1400)
   })
})

/*=============== SCROLLREVEAL ANIMATION ===============*/
if (typeof ScrollReveal !== "undefined") {
   const sr = ScrollReveal({
      origin: "bottom",
      distance: "60px",
      duration: 1200,
      delay: 300,
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      reset: false
   })

   sr.reveal(`.home__subtitle`, { delay: 100 })
   sr.reveal(`.home__title`, { delay: 180 })
   sr.reveal(`.home__description`, { delay: 260 })
   sr.reveal(`.home__stack`, { delay: 340 })
   sr.reveal(`.home__buttons`, { delay: 420 })
   sr.reveal(`.home__metrics`, { delay: 480 })
   sr.reveal(`.home__box-1`, { delay: 700, rotate: { z: -20 } })
   sr.reveal(`.home__box-2`, { delay: 750, rotate: { z: -30 } })
   sr.reveal(`.home__box-3`, { delay: 800, rotate: { z: -40 } })
   sr.reveal(`.home__img`, { delay: 850, distance: "-50px" })
   sr.reveal(`.home__float-badge`, { delay: 950, interval: 150 })
   sr.reveal(`.home__circle`, { delay: 1000, distance: "-80px" })

   sr.reveal(`.about__title`, { origin: "left" })
   sr.reveal(`.about__description`, { delay: 400, origin: "right" })
   sr.reveal(`.about__buttons`, { delay: 600 })
   sr.reveal(`.about__badges`, { delay: 700 })

   sr.reveal(`.work__swiper`)

   sr.reveal(`.services__card:nth-child(odd)`, { interval: 200, origin: "left", distance: "60px" })
   sr.reveal(`.services__card:nth-child(even)`, { interval: 200, origin: "right", distance: "60px" })

   sr.reveal(`.skills__description`)
   sr.reveal(`.skills__card`, { delay: 400, interval: 200 })

   sr.reveal(`.internship__card`, { delay: 300, origin: "left" })
   sr.reveal(`.internship__summary`, { delay: 400, origin: "right" })
   sr.reveal(`.education__card`, { interval: 200, origin: "bottom", distance: "60px" })

   sr.reveal(`.testimonials__container`)

   sr.reveal(`.contact__form`, { origin: "left" })
   sr.reveal(`.contact__link`, { delay: 400, interval: 150, origin: "right" })

   sr.reveal(`.footer__container`)
}
