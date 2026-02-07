const menuBtn = document.getElementById("menuBtn")
const navMenu = document.getElementById("navMenu")
const reveals = document.querySelectorAll(".reveal")
const skillBars = document.querySelectorAll(".bar div")
const links = document.querySelectorAll("nav a")

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show")
})

function revealOnScroll() {
    reveals.forEach(el => {
        const rect = el.getBoundingClientRect()
        const windowHeight = window.innerHeight

        if (rect.top < windowHeight - 120) {
            el.classList.add("active")
        }
    })

    skillBars.forEach(bar => {
        if (bar.getBoundingClientRect().top < window.innerHeight - 120) {
            bar.style.width = bar.dataset.level + "%"
        }
    })
}

function activeMenu() {
    let scrollY = window.pageYOffset

    document.querySelectorAll("section").forEach(sec => {
        const height = sec.offsetHeight
        const top = sec.offsetTop - 140
        const id = sec.getAttribute("id")

        if (scrollY > top && scrollY <= top + height) {
            links.forEach(l => l.classList.remove("active"))
            const activeLink = document.querySelector(`nav a[href*=${id}]`)
            if (activeLink) activeLink.classList.add("active")
        }
    })
}

window.addEventListener("scroll", () => {
    revealOnScroll()
    activeMenu()
})

revealOnScroll()

/* BACKGROUND FLOATING ELEMENTS */

const shapes = document.querySelectorAll(".bg-shape")

shapes.forEach(shape => {
    let x = Math.random() * window.innerWidth
    let y = Math.random() * window.innerHeight
    let vx = (Math.random() * 0.25) + 0.05
    let vy = (Math.random() * 0.25) + 0.05

    function move() {
        x += vx
        y += vy

        if (x > window.innerWidth || x < -300) vx *= -1
        if (y > window.innerHeight || y < -300) vy *= -1

        shape.style.transform = `translate(${x}px, ${y}px)`
        requestAnimationFrame(move)
    }

    move()
})

/* NAV INDICATOR */

const navLinks = document.querySelectorAll("nav a")
const indicator = document.querySelector(".nav-indicator")

function moveIndicator(el) {
    const linkRect = el.getBoundingClientRect()
    const navRect = el.parentElement.getBoundingClientRect()

    indicator.style.width = linkRect.width + "px"
    indicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`
}

navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
        moveIndicator(link)
    })
})

window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset

    navLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute("href"))
        if (!section) return

        const top = section.offsetTop - 160
        const bottom = top + section.offsetHeight

        if (scrollY >= top && scrollY < bottom) {
            navLinks.forEach(l => l.classList.remove("active"))
            link.classList.add("active")
            moveIndicator(link)
        }
    })
})

window.addEventListener("load", () => {
    const activeLink = document.querySelector("nav a.active") || navLinks[0]
    moveIndicator(activeLink)
})

/* TYPING EFFECT */

const words = ["Frontend Developer"]
let i = 0
let j = 0
let current = ""
let deleting = false

function typeEffect() {
    const text = document.getElementById("typing")

    if (!deleting && j <= words[i].length) {
        current = words[i].slice(0, j++)
    }

    if (deleting && j >= 0) {
        current = words[i].slice(0, j--)
    }

    if (j === words[i].length) {
        deleting = true
    }

    if (deleting && j === 0) {
        deleting = false
        i = (i + 1) % words.length
    }

    text.textContent = current
    setTimeout(typeEffect, deleting ? 80 : 120)
}

typeEffect()
