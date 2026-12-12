import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function animateChapters(scope: HTMLElement) {
  const media = gsap.matchMedia(scope)
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.to(".v6-progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    })
    scope.querySelectorAll(".v6-ch").forEach((chapter) => {
      gsap.fromTo(
        chapter.querySelector(".v6-numeral"),
        { yPercent: 18 },
        {
          yPercent: -28,
          ease: "none",
          scrollTrigger: {
            trigger: chapter.querySelector(".v6-opener"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      )
    })
    const pending = Array.from(scope.querySelectorAll(".v6-rise")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    )
    if (!pending.length) return
    gsap.set(pending, { opacity: 0, y: 28 })
    ScrollTrigger.batch(pending, {
      start: "top bottom",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: "power3.out",
          stagger: 0.06,
          overwrite: true,
        }),
    })
  })
  return () => media.revert()
}
