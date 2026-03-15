"use client"

import { useEffect } from "react"

export default function ScrollReveal() {

  useEffect(() => {
    
    const revealOnScroll = () => {
      const revealElements = document.querySelectorAll(".reveal")
      const windowHeight = window.innerHeight
      const revealPoint = 150
      revealElements.forEach((el) => {
        const elTop = el.getBoundingClientRect().top
        if (elTop < windowHeight - revealPoint) {
          el.classList.add("visible")
        }
      })
    }

    window.addEventListener("scroll", revealOnScroll)
    revealOnScroll()

    return () => {
      window.removeEventListener("scroll", revealOnScroll)
    }
  }, [])

  return null
}
