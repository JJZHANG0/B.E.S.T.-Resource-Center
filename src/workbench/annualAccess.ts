// The encrypted deck loads only on demand. A classic script works on Pages and file://.
function loadCiphertext(): Promise<Uint8Array<ArrayBuffer>> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const fail = () => {
      script.remove()
      reject(new Error('无法加载年度计划，请检查网络或离线文件后重试。'))
    }
    script.src = './assets/annual/plan-2027.js?v=c26ae3fbca7c'
    script.onerror = fail
    script.onload = () => {
      try {
        const data = atob(script.dataset.payload ?? '')
        if (data.length < 44) return fail()
        const bytes = new Uint8Array(data.length)
        for (let i = 0; i < data.length; i++) bytes[i] = data.charCodeAt(i)
        script.remove()
        resolve(bytes)
      } catch { fail() }
    }
    document.head.append(script)
  })
}

export async function unlockAnnualPlan(passphrase: string) {
  const subtle = window.crypto?.subtle
  if (!subtle || typeof DecompressionStream === 'undefined') {
    throw new Error('请使用最新版浏览器，通过 HTTPS 或本地文件打开工作台。')
  }
  const data = await loadCiphertext()
  const password = await subtle.importKey('raw', new TextEncoder().encode(passphrase), 'PBKDF2', false, ['deriveKey'])
  const key = await subtle.deriveKey(
    {name: 'PBKDF2', salt: data.subarray(0, 16), iterations: 1200000, hash: 'SHA-256'},
    password, {name: 'AES-GCM', length: 256}, false, ['decrypt']
  )
  let compressed: ArrayBuffer
  try {
    compressed = await subtle.decrypt({name: 'AES-GCM', iv: data.subarray(16, 28)}, key, data.subarray(28))
  } catch {
    throw new Error('密码有误，请重新输入。')
  }
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).text()
}
