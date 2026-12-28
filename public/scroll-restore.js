(() => {
  const style = document.createElement('style')
  style.textContent = 'html[data-restoring-scroll] body{visibility:hidden}'
  document.head.append(style)

  const key = () => 'page-scroll:' + location.pathname + location.search + location.hash
  const read = () => {
    try { return sessionStorage.getItem(key()) } catch { return null }
  }
  const save = () => {
    try { sessionStorage.setItem(key(), String(window.scrollY)) } catch { /* Storage may be disabled. */ }
  }
  const reloading = performance.getEntriesByType('navigation')[0]?.type === 'reload'
  const saved = reloading ? read() : null

  if (reloading) {
    document.documentElement.dataset.restoringScroll = 'true'
    if (saved !== null) {
      history.scrollRestoration = 'manual'
      document.addEventListener('DOMContentLoaded', () => {
        requestAnimationFrame(() => {
          window.scrollTo(0, Number(saved))
          document.documentElement.removeAttribute('data-restoring-scroll')
        })
      })
    } else {
      window.addEventListener('pageshow', () => {
        requestAnimationFrame(() => document.documentElement.removeAttribute('data-restoring-scroll'))
      })
    }
  } else {
    window.addEventListener('pageshow', save)
  }

  window.addEventListener('scroll', () => {
    if (!document.documentElement.hasAttribute('data-restoring-scroll')) save()
  }, { passive: true })
  window.addEventListener('pagehide', () => {
    save()
    if (reloading && saved !== null) history.scrollRestoration = 'auto'
  })
})()
