import { useEffect, useState } from 'react'
import { markdown$, MDXEditor } from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'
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
    if (!fileHandle) return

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
        {/*<textarea value={text} onChange={(e) => { setText(e.target.value) }} />*/}
        <MDXEditor markdown={text} onChange={(markdown) => { setText(markdown) }} />
      </div>
    </>
  )
}

export default App
import { useEffect, useState } from 'react'
import { markdown$, MDXEditor } from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'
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
    if (!fileHandle) return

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
        {/*<textarea value={text} onChange={(e) => { setText(e.target.value) }} />*/}
        <MDXEditor markdown={text} onChange={(markdown) => { setText(markdown) }} />
      </div>
    </>
  )
}

export default App
