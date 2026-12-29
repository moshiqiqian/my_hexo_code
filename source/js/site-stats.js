// 不蒜子负责上报和回填。这里只观察站点总数，不额外请求统计接口。
(() => {
  const isCount = value => /^\d+$/.test(value)

  for (const metric of ['site_uv', 'site_pv']) {
    const field = document.getElementById('busuanzi_value_' + metric)
    if (!field) continue

    // localStorage 按站点隔离。缓存仅供显示，不参与实时计数。
    const key = 'busuanzi:last:' + metric
    const observer = new MutationObserver(saveCount)
    const timeout = setTimeout(() => {
      let cached
      try {
        cached = localStorage.getItem(key)
      } catch {
        // 浏览器可能禁用本地存储。
      }
      if (isCount(cached)) {
        field.title = '上次成功获取的数值'
        field.textContent = cached
      } else {
        field.textContent = '暂不可用'
      }
      // 跳过本次回填，继续等待不蒜子返回实时数字。
      observer.takeRecords()
    }, 6000)

    function saveCount () {
      const value = field.textContent.trim()
      if (!isCount(value)) return
      clearTimeout(timeout)
      observer.disconnect()
      field.removeAttribute('title')
      try {
        localStorage.setItem(key, value)
      } catch {
        // 写入失败不影响实时显示。
      }
    }

    observer.observe(field, { childList: true, characterData: true, subtree: true })
    saveCount() // 统计脚本也可能已经先返回。
  }
})()
