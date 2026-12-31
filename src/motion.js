// Motion layer: scroll-driven dawn, staggered reveals, card tilt, magnetic buttons, cursor glow, count-up and route view transitions.
// Everything respects prefers-reduced-motion and fine-pointer checks, and costs nothing when idle.
import { nextTick } from 'vue'

const canMatch = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
export const reducedMotion = () =>
  canMatch && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () =>
  canMatch && window.matchMedia('(hover: hover) and (pointer: fine)').matches

// --- Scroll progress → --scroll-p (0..1) on <body> (dawn tint) and the reading bar ---
// --scroll-p is registered as non-inherited (style.css): inherited from <html> it restyled every card on every scroll frame.
function initScrollProgress() {
  const root = document.documentElement
  let queued = false
  const update = () => {
    queued = false
    const max = root.scrollHeight - window.innerHeight
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    document.body.style.setProperty('--scroll-p', p.toFixed(4))
    document.querySelector('.read-progress')?.style.setProperty('--scroll-p', p.toFixed(4))
    root.classList.toggle('is-long-page', max > window.innerHeight * 1.5)
    root.classList.toggle('is-scrolled', window.scrollY > 40)
  }
  const schedule = () => {
    if (!queued) {
      queued = true
      requestAnimationFrame(update)
    }
  }
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
  new window.ResizeObserver(schedule).observe(document.body)
  update()
}

// --- Cursor glow: one fixed element following the pointer ---
function initCursorGlow() {
  if (!finePointer() || reducedMotion()) return
  const glow = document.createElement('div')
  glow.className = 'cursor-glow'
  glow.setAttribute('aria-hidden', 'true')
  document.body.appendChild(glow)
  let x = 0
  let y = 0
  let queued = false
  window.addEventListener(
    'pointermove',
    (e) => {
      x = e.clientX
      y = e.clientY
      glow.classList.add('is-on')
      if (!queued) {
        queued = true
        requestAnimationFrame(() => {
          queued = false
          glow.style.transform = `translate3d(${x}px, ${y}px, 0)`
        })
      }
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', () => glow.classList.remove('is-on'))
}

// --- v-reveal: one short fade/slide when the element scrolls into view. ---
// The element is hidden (.reveal-wait) only while it waits off screen, and is shown at once, without animation, whenever the scroll
// is too fast for a reveal to be seen: on a fling, a jump to the end or a restored position there must never be a blank card.
const REVEAL_LEAD = 40 // px below the fold where the reveal starts
const REVEAL_FAST = 2.5 // px/ms
const REVEAL_JUMP = 250 // px in one frame
const REVEAL_STAGGER = 50 // ms between cards that appear together
const REVEAL_STAGGER_MAX = 3 // steps, so no card waits longer than 150 ms
const waiting = new Set()
let revealObserver = null
let lastY = 0
let lastT = 0

function settle(el) {
  waiting.delete(el)
  revealObserver?.unobserve(el)
  el.classList.remove('reveal-wait')
}
function reveal(el, step) {
  settle(el)
  el.style.setProperty('--reveal-delay', `${Math.min(step, REVEAL_STAGGER_MAX) * REVEAL_STAGGER}ms`)
  el.classList.add('reveal-run')
  const done = (e) => {
    if (e.target !== el) return
    el.classList.remove('reveal-run')
    el.style.removeProperty('--reveal-delay')
    el.removeEventListener('animationend', done)
    el.removeEventListener('animationcancel', done)
  }
  el.addEventListener('animationend', done)
  el.addEventListener('animationcancel', done)
}
function onRevealScroll() {
  const now = window.performance.now()
  const dy = window.scrollY - lastY
  const dt = Math.max(1, now - lastT)
  lastY = window.scrollY
  lastT = now
  if (!waiting.size || (Math.abs(dy) < REVEAL_JUMP && Math.abs(dy) / dt < REVEAL_FAST)) return
  // Read all positions first, then write, to avoid layout thrashing.
  const limit = window.innerHeight * 2.5
  const near = [...waiting].filter((el) => el.getBoundingClientRect().top < limit)
  near.forEach(settle)
}
function initReveal() {
  if (!('IntersectionObserver' in window)) return
  revealObserver = new IntersectionObserver(
    (entries) => {
      let step = 0
      entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
        if (!waiting.has(target)) return
        if (boundingClientRect.bottom <= 0) settle(target)
        else if (isIntersecting) reveal(target, step++)
      })
    },
    { rootMargin: `0px 0px ${REVEAL_LEAD}px 0px` },
  )
  window.addEventListener('scroll', onRevealScroll, { passive: true })
}
const vReveal = {
  mounted(el) {
    if (!revealObserver || reducedMotion()) return
    el.classList.add('reveal-wait')
    waiting.add(el)
    revealObserver.observe(el)
  },
  unmounted: settle,
}

// --- v-tilt: 3D tilt toward the pointer + gold edge light at the pointer position ---
const vTilt = {
  mounted(el) {
    if (!finePointer() || reducedMotion()) return
    el.classList.add('tilt')
    let queued = false
    let px = 0.5
    let py = 0.5
    const apply = () => {
      queued = false
      el.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    }
    el._tiltMove = (e) => {
      const r = el.getBoundingClientRect()
      px = (e.clientX - r.left) / r.width
      py = (e.clientY - r.top) / r.height
      if (!queued) {
        queued = true
        requestAnimationFrame(apply)
      }
    }
    el._tiltLeave = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
    el.addEventListener('pointermove', el._tiltMove, { passive: true })
    el.addEventListener('pointerleave', el._tiltLeave)
  },
  unmounted(el) {
    if (el._tiltMove) el.removeEventListener('pointermove', el._tiltMove)
    if (el._tiltLeave) el.removeEventListener('pointerleave', el._tiltLeave)
  },
}

// --- v-magnetic: element drifts slightly toward the pointer ---
const vMagnetic = {
  mounted(el, binding) {
    if (!finePointer() || reducedMotion()) return
    const strength = typeof binding.value === 'number' ? binding.value : 0.25
    el.classList.add('magnetic')
    el._magMove = (e) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * strength
      const dy = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
      el.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
    }
    el._magLeave = () => {
      el.style.setProperty('--mag-x', '0px')
      el.style.setProperty('--mag-y', '0px')
    }
    el.addEventListener('pointermove', el._magMove, { passive: true })
    el.addEventListener('pointerleave', el._magLeave)
  },
  unmounted(el) {
    if (el._magMove) el.removeEventListener('pointermove', el._magMove)
    if (el._magLeave) el.removeEventListener('pointerleave', el._magLeave)
  },
}

// --- v-count-up: animates a number from 0 to the bound value when it scrolls into view ---
function runCount(el, target) {
  if (reducedMotion()) {
    el.textContent = String(target)
    return
  }
  const duration = 1400
  const start = window.performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = String(Math.round(target * eased))
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
const vCountUp = {
  mounted(el, binding) {
    const target = Number(binding.value) || 0
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      el.textContent = String(target)
      return
    }
    el.textContent = '0'
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          runCount(el, target)
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    el._countIO = io
  },
  unmounted(el) {
    el._countIO?.disconnect()
  },
}

// --- v-icon-glow: samples the icon's average colour into --icon-glow on the closest card ---
function sampleIcon(img) {
  try {
    const c = document.createElement('canvas')
    c.width = c.height = 8
    const x = c.getContext('2d', { willReadFrequently: true })
    x.drawImage(img, 0, 0, 8, 8)
    const d = x.getImageData(0, 0, 8, 8).data
    let r = 0
    let g = 0
    let b = 0
    let n = 0
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) continue
      r += d[i]
      g += d[i + 1]
      b += d[i + 2]
      n++
    }
    if (!n) return
    const card = img.closest('.app-card') || img.parentElement
    card.style.setProperty(
      '--icon-glow',
      `rgba(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)}, 0.55)`,
    )
  } catch {
    /* cross-origin or decode failure: keep the default gold glow */
  }
}
// The glow is visible on hover only, so the icon is sampled on the first hover and never while scrolling.
const vIconGlow = {
  mounted(el) {
    const card = el.closest('.app-card') || el.parentElement
    const sample = () => {
      if (!el.complete || !el.naturalWidth) return
      card.removeEventListener('pointerenter', sample)
      sampleIcon(el)
    }
    card.addEventListener('pointerenter', sample)
  },
}

// --- Route view transitions (cross-fade between pages where the browser supports it) ---
function initViewTransitions(router) {
  if (typeof document === 'undefined' || !document.startViewTransition) return
  let finish = null
  router.beforeResolve((to, from) => {
    if (!from.matched.length || to.path === from.path || reducedMotion()) return
    return new Promise((resolve) => {
      document.startViewTransition(
        () =>
          new Promise((done) => {
            finish = done
            resolve()
          }),
      )
    })
  })
  router.afterEach(async () => {
    if (!finish) return
    await nextTick()
    finish()
    finish = null
  })
}

export function installMotion(app, router) {
  app.directive('reveal', vReveal)
  app.directive('tilt', vTilt)
  app.directive('magnetic', vMagnetic)
  app.directive('count-up', vCountUp)
  app.directive('icon-glow', vIconGlow)
  if (typeof window === 'undefined') return
  initScrollProgress()
  initReveal()
  initCursorGlow()
  initViewTransitions(router)
}
