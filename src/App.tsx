import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("")
  const [fileHandle, setFileHandle] = useState(null)

  async function openFile() {
    const [handle] = await window.showOpenFilePicker()
    setFileHandle(handle)
    const fileData = await handle.getFile()
    const fileText = await fileData.text()
    setText(fileText)
  }

  useEffect(() => {
    async function saveFile() {
      const stream = await fileHandle.createWritable()
      await stream.write(text)
      await stream.close()
    }

    saveFile()
  }, [fileHandle, text])

  return (
    <>
      <div>
        <button onClick={() => { openFile() }}>Open file</button>
        <textarea value={text} onChange={(e) => { setText(e.target.value) }} />
      </div>
    </>
  )
}

export default App
