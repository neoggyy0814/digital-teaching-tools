import { useEffect, useState } from 'react'

export default function CustomInstructions({
  pageId = 'workshop-instructions',
  title = '通用版自訂指令',
  description = '可複製完整指令，貼入支援個人化指令的 AI 平台，也可以下載 TXT 檔案保存。',
  fileName = 'general-custom-instructions.txt',
  downloadName = '通用版自訂指令.txt',
  downloadLabel = '下載 TXT 檔案',
  contentLabel = '完整通用版指令',
  note,
  versions,
}) {
  const instructionUrl = `${import.meta.env.BASE_URL}workshop/files/${fileName}`
  const [text, setText] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch(instructionUrl, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Unable to load instructions')
        return response.text()
      })
      .then(setText)
      .catch(error => {
        if (error.name !== 'AbortError') setLoadError(true)
      })
    return () => controller.abort()
  }, [instructionUrl])

  const copyInstructions = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('已複製')
    } catch {
      setCopyStatus('無法自動複製，請選取下方全文後複製。')
    }
  }

  return <main className="workshop" id={pageId}>
    <div className="workshop-inner custom-instructions-page">
      <a className="workshop-back" href="#workshop-20261202">返回研習大綱</a>
      <header className="workshop-header">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className="custom-instructions-content">
        {versions && <nav className="custom-instructions-actions" aria-label="指令檔案語言版本">
          {versions.map(version => <a key={version.hash} href={version.hash}
            aria-current={version.hash === `#${pageId}` ? 'page' : undefined}>{version.label}</a>)}
        </nav>}
        <div className="custom-instructions-actions">
          <button type="button" onClick={copyInstructions} disabled={text === null}>複製指令</button>
          <a href={instructionUrl} download={downloadName}>{downloadLabel}</a>
          <span role="status" aria-live="polite">{copyStatus}</span>
        </div>
        <pre className="custom-instructions-text" tabIndex={0} aria-label={contentLabel}>{text ?? (loadError ? '無法載入指令，請重新整理或使用下載入口。' : '載入指令中…')}</pre>
        {note && <p>{note}</p>}
      </div>
    </div>
  </main>
}
