// Butterfly 在构建时填入版权年份。沿用主题的建站年和署名，仅刷新页脚。
(() => {
  const label = document.querySelector('#footer .footer-copyright .copyright')
  if (!label) return

  const original = label.textContent
  const range = /^(©\s*)(\d{4})(?:\s*[-–]\s*\d{4})?/
  const match = original.match(range)
  if (!match) return

  const start = Number(match[2])
  const hour = 60 * 60 * 1000
  let timer

  function syncYear () {
    clearTimeout(timer)
    // 北京时间为 UTC+8，访客所在地的时区不影响跨年时间。
    const now = Date.now() + 8 * hour
    const year = new Date(now).getUTCFullYear()
    const years = year > start ? start + ' - ' + year : String(start)
    const text = original.replace(range, match[1] + years)
    if (label.textContent !== text) label.textContent = text

    // 长延时可能溢出，平时每天核对一次，年末精确等到元旦零点。
    const untilJanuary = Date.UTC(year + 1, 0, 1) - now
    timer = setTimeout(syncYear, Math.min(24 * hour, untilJanuary))
  }

  syncYear()
  window.addEventListener('pageshow', syncYear)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncYear()
  })
})()
