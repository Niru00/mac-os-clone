import { useEffect, useState } from 'react'
import WindowPanel from './WindowPanel'
import ReactMarkdown from 'react-markdown'
import "./note.scss"

const Note = ({setIsOpen,windowName, bringToFront,windowZ}) => {
  const [markdown, setMarkdown] = useState('')

  useEffect(() => {
    fetch('/note.txt')
      .then(res => res.text())
      .then(text => setMarkdown(text))
      .catch(err => console.error('Error fetching note:', err))
  }, [])

  return (
    <WindowPanel setIsOpen={setIsOpen} windowName={windowName} bringToFront={bringToFront} windowZ={windowZ}>
      <div className="notePanel">
        {markdown ? <ReactMarkdown>{markdown}</ReactMarkdown> : <p>Loading...</p>}
      </div>
    </WindowPanel>
  )
}

export default Note
