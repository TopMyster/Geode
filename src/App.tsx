import { useRef, useState } from 'react'
import { headingsPlugin, listsPlugin, markdownShortcutPlugin, MDXEditor, quotePlugin } from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'
import './App.css'

function App() {
  const editorRef = useRef(null)
  const [fileHandle, setFileHandle] = useState(null)

  async function openFile() {
    const [handle] = await window.showOpenFilePicker()
    setFileHandle(handle)
    const fileData = await handle.getFile()
    const fileText = await fileData.text()
    editorRef.current.setMarkdown(fileText)
  }

  async function saveFile() {
    const stream = await fileHandle.createWritable()
    await stream.write(editorRef.current.getMarkdown())
    await stream.close()
  }

  return (
    <>
      <div>
        <button onClick={() => { openFile() }}>Open file</button>
        <MDXEditor ref={editorRef} markdown="" onChange={saveFile} plugins={[headingsPlugin(), listsPlugin(), quotePlugin(), markdownShortcutPlugin() ]} contentEditableClassName="markdown-text"/>
      </div>
    </>
  )
}

export default App
